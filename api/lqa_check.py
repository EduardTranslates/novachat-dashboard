"""
api/lqa_check.py - Vercel Python Serverless Function wrapping lqa_checks.py.

Supports two glossary/rule profiles:
  - "core":     Exact 6-term glossary & rules.json from novachat-es-ca-lqa (default for batch)
  - "extended": 104-term SaaS & Customer Support ES/CA glossary + CIARA v1.1.1 expanded rules

Zero external dependencies (Python standard library only).
"""

import json
import sys
import time
from collections import Counter
from http.server import BaseHTTPRequestHandler
from pathlib import Path
from urllib.parse import parse_qs, urlparse

API_DIR = str(Path(__file__).resolve().parent)
if API_DIR not in sys.path:
    sys.path.insert(0, API_DIR)

from _lqa_checks import consolidate, run  # noqa: E402
from _lqa_data import (  # noqa: E402
    EXTENDED_GLOSSARY,
    EXTENDED_RULES,
    GLOSSARY,
    RULES,
    SAMPLE_STRINGS,
)

CFG_PROFILES = {
    "core": {"rules": RULES, "glossary": GLOSSARY},
    "extended": {"rules": EXTENDED_RULES, "glossary": EXTENDED_GLOSSARY},
}
VALID_LOCALES = {"es-ES", "ca-ES"}


def build_response(rows: list[dict], profile: str = "core") -> dict:
    if not isinstance(rows, list) or not 1 <= len(rows) <= 100:
        raise ValueError("Provide 1 to 100 rows per batch.")
    rows = [sanitize_row(row, idx) for idx, row in enumerate(rows, 1)]
    seen = set()
    for row in rows:
        if row["id"] in seen:
            raise ValueError(f"Duplicate row ID '{row['id']}'. Use a unique ID for each row.")
        seen.add(row["id"])
    chosen_profile = "extended" if profile == "extended" else "core"
    cfg = CFG_PROFILES[chosen_profile]

    t0 = time.perf_counter()
    issues = run(rows, cfg)
    defects = consolidate(issues)
    elapsed_ms = round((time.perf_counter() - t0) * 1000, 2)

    flagged_ids = {i["id"] for i in issues}
    sev_counts = Counter(i["severity"] for i in issues)
    def_sev_counts = Counter(d["severity"] for d in defects)
    check_counts = Counter(i["check"] for i in issues)

    return {
        "ok": True,
        "engine": "python-serverless",
        "profile": chosen_profile,
        "glossary_terms": len(cfg["glossary"]),
        "python_version": sys.version.split()[0],
        "elapsed_ms": elapsed_ms,
        "strings_checked": len(rows),
        "flagged_strings": len(flagged_ids),
        "clean_strings": len(rows) - len(flagged_ids),
        "issue_count": len(issues),
        "defect_count": len(defects),
        "by_severity": {
            "Critical": sev_counts.get("Critical", 0),
            "Major": sev_counts.get("Major", 0),
            "Minor": sev_counts.get("Minor", 0),
        },
        "defect_by_severity": {
            "Critical": def_sev_counts.get("Critical", 0),
            "Major": def_sev_counts.get("Major", 0),
            "Minor": def_sev_counts.get("Minor", 0),
        },
        "by_check": dict(check_counts.most_common()),
        "issues": issues,
        "defects": defects,
    }


def sanitize_row(raw: dict, idx: int = 1) -> dict:
    if not isinstance(raw, dict):
        raise ValueError(f"Row {idx} must be an object.")
    locale = str(raw.get("locale", "es-ES")).strip()
    if locale not in VALID_LOCALES:
        raise ValueError(f"Unsupported locale '{locale}'. Expected 'es-ES' or 'ca-ES'.")

    raw_max = raw.get("max_chars")
    max_chars = "" if raw_max is None else str(raw_max).strip()
    if max_chars and (not max_chars.isascii() or not max_chars.isdigit() or
                      len(max_chars) > 16 or int(max_chars) > 9007199254740991):
        raise ValueError(f"Row {idx}: max_chars must be a non-negative integer or empty.")

    raw_id = raw.get("id")
    row_id = f"CUSTOM-{idx:03d}" if raw_id is None else str(raw_id)
    if not row_id.strip() or len(row_id) > 40:
        raise ValueError(f"Row {idx}: ID must contain 1 to 40 characters.")
    row = dict(id=row_id, locale=locale, max_chars=max_chars)
    for field in ("source", "target"):
        value = raw.get(field, "")
        if not isinstance(value, str):
            raise ValueError(f"Row {idx}: {field} must be text.")
        if len(value) > 2000:
            raise ValueError(f"Row {idx}: {field} has {len(value)} characters (maximum 2000).")
        row[field] = value
    return row


class handler(BaseHTTPRequestHandler):
    def _send_json(self, status: int, payload: dict) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self) -> None:
        self.send_response(204)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self) -> None:
        qs = parse_qs(urlparse(self.path).query)
        mode = qs.get("mode", ["health"])[0]
        profile = qs.get("profile", ["core"])[0]
        if mode == "batch":
            self._send_json(200, build_response(SAMPLE_STRINGS, profile=profile))
            return

        self._send_json(
            200,
            {
                "ok": True,
                "engine": "python-serverless",
                "python_version": sys.version.split()[0],
                "checks_count": 10,
                "core_glossary_terms": len(GLOSSARY),
                "extended_glossary_terms": len(EXTENDED_GLOSSARY),
                "sample_strings": len(SAMPLE_STRINGS),
            },
        )

    def do_POST(self) -> None:
        try:
            content_len = int(self.headers.get("Content-Length", "0"))
            if content_len > 256_000:
                self._send_json(413, {"ok": False, "error": "Payload too large."})
                return

            raw_body = self.rfile.read(content_len) if content_len > 0 else b"{}"
            body = json.loads(raw_body.decode("utf-8"))
        except Exception:
            self._send_json(400, {"ok": False, "error": "Invalid JSON request body."})
            return

        if not isinstance(body, dict):
            self._send_json(400, {"ok": False, "error": "Expected a JSON object."})
            return
        mode = body.get("mode", "single")
        profile = body.get("profile", "core")
        try:
            if mode == "batch":
                rows = body.get("rows", SAMPLE_STRINGS)
            elif mode == "single":
                rows = [body.get("row", body)]
            else:
                raise ValueError("Expected mode single or batch.")
            result = build_response(rows, profile=profile)
        except ValueError as err:
            self._send_json(400, {"ok": False, "error": str(err)})
            return

        self._send_json(200, result)
