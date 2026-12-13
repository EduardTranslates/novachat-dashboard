"""
test_integrity.py - Automated data, LQA engine & CIARA v1.1.1 parity checks for CI.

Run from repository root:
    python scripts/test_integrity.py
"""

import csv
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / "src" / "data" / "novachat_data.json"
QA_REPORT_PATH = ROOT / "raw-data" / "lqa-checker" / "qa_report.csv"


def load_api_module():
    spec = importlib.util.spec_from_file_location("lqa_check", ROOT / "api" / "lqa_check.py")
    assert spec and spec.loader
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def test_compiled_json():
    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    kpis = data["kpis"]

    # 1. MQM Defects (28 — harmonized with novachat-es-ca-lqa & CIARA v1.1.1)
    assert len(data["defects"]) == 28, f"Expected 28 defects, got {len(data['defects'])}"
    assert kpis["total_defects"] == 28
    assert kpis["defects_by_locale"] == {"es-ES": 15, "ca-ES": 13}
    assert kpis["defects_by_severity"] == {"Critical": 3, "Major": 12, "Minor": 13}
    assert kpis["defects_by_layer"] == {
        "Python UI checker": 17,
        "Promptfoo evals": 4,
        "Human review": 7,
    }

    by_id = {d["id"]: d for d in data["defects"]}
    assert by_id["D-006"]["mqm_category"] == "Safety / policy consistency"
    assert len(by_id["D-010"]["recommended_fix"]) <= 50, f"D-010 fix exceeds 50 chars: {by_id['D-010']['recommended_fix']!r}"
    assert by_id["D-023"]["target_current"].endswith(" "), f"D-023 trailing space stripped: {by_id['D-023']['target_current']!r}"
    assert by_id["D-025"]["severity"] == "Major"

    # 2. Eval cases (12) & Recorded Evaluations (72 — frozen historical v1)
    assert len(data["cases"]) == 12
    assert len(data["runs_summary"]) == 6
    assert len(data["evaluations"]) == 72
    assert all(e["answer"].strip() for e in data["evaluations"]), "Found empty recorded answer"
    assert kpis["auto_human_agreement"] == 70
    assert kpis["disagreements_count"] == 2
    assert kpis["query_count"] == 6
    assert kpis["baseline_critical_fails"] == 8
    assert kpis["grounded_critical_fails"] == 0

    for c in data["cases"]:
        cid = c["case_id"]
        matching = [e for e in data["evaluations"] if e["case_id"] == cid]
        assert len(matching) == 6, f"{cid} has {len(matching)} runs, expected 6"

    # 3. Judge Calibration (20)
    assert len(data["calibration"]) == 20
    assert kpis["calibration_legacy_regex_agree"] == 14
    assert kpis["calibration_current_regex_agree"] == 16
    assert kpis["calibration_judge_agree"] == 20
    assert kpis["calibration_suite_agree"] == 20

    # 4. System Prompts
    assert "Ajustes > Suscripción" in data["prompts"]["grounded"]
    assert "Configuració > Subscripció" in data["prompts"]["grounded"]
    assert "Ajustes > Suscripción" not in data["prompts"]["baseline"]

    # 5. LQA Checker Data (6 Core, 104 Extended)
    assert len(data["lqa_checker"]["glossary"]) == 6
    assert len(data["lqa_checker"]["extended_glossary"]) == 104
    assert len(data["lqa_checker"]["sample_strings"]) == 20
    assert len(data["lqa_checker"]["extended_rules"].get("contextual_castilianisms_ca", [])) == 2
    print("PASS test_compiled_json (28 defects harmonized, D-006/D-010/D-023/D-025 verified, 104 Extended terms)")


def test_python_serverless_core_parity_and_consolidation():
    mod = load_api_module()
    res = mod.build_response(mod.SAMPLE_STRINGS, profile="core")

    with QA_REPORT_PATH.open(encoding="utf-8", newline="") as f:
        expected = list(csv.DictReader(f))

    assert res["strings_checked"] == 20
    assert res["flagged_strings"] == 12
    assert res["clean_strings"] == 8
    assert res["issue_count"] == 14
    assert res["defect_count"] == 12
    assert res["by_severity"] == {"Critical": 0, "Major": 7, "Minor": 7}
    assert res["defect_by_severity"] == {"Critical": 0, "Major": 7, "Minor": 5}
    assert res["issues"] == expected, "Core serverless output diverged from qa_report.csv"
    print("PASS test_python_serverless_core_parity_and_consolidation (14 signals -> 12 consolidated defects)")


def test_python_serverless_ciara_111_rules():
    mod = load_api_module()

    # Clean sample rows stay 100% clean in Extended (104 terms)
    core_res = mod.build_response(mod.SAMPLE_STRINGS, profile="core")
    flagged_core_ids = {i["id"] for i in core_res["issues"]}
    clean_rows = [r for r in mod.SAMPLE_STRINGS if r["id"] not in flagged_core_ids]
    assert len(clean_rows) == 8
    ext_clean = mod.build_response(clean_rows, profile="extended")
    assert ext_clean["issue_count"] == 0, f"FP on clean strings: {ext_clean['issues']}"

    # 1. Missing translation
    empty_res = mod.build_response(
        [{"id": "E1", "locale": "es-ES", "source": "Save", "target": "   ", "max_chars": "20"}],
        profile="extended",
    )
    assert empty_res["by_check"] == {"missing_translation": 1}

    # 2. Extended glossary + Castilianisms + IEC 2016 accents
    probe = [{
        "id": "EXT-1", "locale": "ca-ES",
        "source": "Download the file and reset your password.",
        "target": "Adéu! Pots descargar el archivo i canviar la contraseña.",
        "max_chars": "120",
    }]
    ext_res = mod.build_response(probe, profile="extended")
    assert {"castilianism", "obsolete_diacritic", "glossary"} <= set(ext_res["by_check"])

    # 3. CIARA 1.1.1 salutations (suscriptor/suscriptores/lector/lectores) & neutral phrases
    for bad in ("Estimado suscriptor:", "Estimados lectores:", "Hola, estimado cliente:"):
        r = mod.build_response([{"id": "G", "locale": "es-ES", "source": "", "target": bad, "max_chars": ""}], profile="extended")
        assert "gendered_language" in r["by_check"], bad
    for safe in ("Estimado suscriptore", "Tiempo estimado de espera", "El servidor está conectado."):
        r = mod.build_response([{"id": "G", "locale": "es-ES", "source": "", "target": safe, "max_chars": ""}], profile="extended")
        assert r["issue_count"] == 0, safe

    # 4. CIARA 1.1.1 URLs (case-insensitive + preserves trailing prose ?/!)
    for bad_u in ("Has visto https://ejemplo.es?", "Funciona [enlace](https://ejemplo.es/?q=1)?"):
        r = mod.build_response([{"id": "U", "locale": "es-ES", "source": "", "target": bad_u, "max_chars": ""}], profile="extended")
        assert "missing_inverted_mark" in r["by_check"], bad_u
    for good_u in ("Visita HTTPS://ejemplo.es/?q=1", "¿Funciona [enlace](https://ejemplo.es/?q=1)?"):
        r = mod.build_response([{"id": "U", "locale": "es-ES", "source": "", "target": good_u, "max_chars": ""}], profile="extended")
        assert r["issue_count"] == 0, good_u

    # 5. CIARA 1.1.1 Option B homographs + C12 handoff
    for bad_ca in ("Mètode de pago invàlid.", "Hi ha hagut un fallo tècnic."):
        r = mod.build_response([{"id": "H", "locale": "ca-ES", "source": "", "target": bad_ca, "max_chars": ""}], profile="extended")
        assert "castilianism" in r["by_check"], bad_ca
    for handoff_or_verb in (
        "Si no pago mensual, em cancel·len el pla?",
        "Aquest rebut el pago demà.",
        "El pago mensual és obligatori.",
        "El fallo tècnic s’ha resolt.",
    ):
        r = mod.build_response([{"id": "H", "locale": "ca-ES", "source": "", "target": handoff_or_verb, "max_chars": ""}], profile="extended")
        assert r["issue_count"] == 0, (handoff_or_verb, r["issues"])

    # 6. Bidirectional catalan_in_es
    r_ca_es = mod.build_response(
        [{"id": "B1", "locale": "es-ES", "source": "", "target": "Ve a Configuració > Subscripció.", "max_chars": ""}],
        profile="extended",
    )
    assert "catalan_in_es" in r_ca_es["by_check"]

    print("PASS test_python_serverless_ciara_111_rules (0 FP, Option B homographs, URLs, salutations, empty targets)")


def test_request_validation():
    """Exercise HTTP responses in memory, including limits and generated IDs."""
    import io
    mod = load_api_module()

    def post(data, expected):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        request = object.__new__(mod.handler)
        request.headers = {"Content-Length": str(len(body))}
        request.rfile = io.BytesIO(body)
        result = []
        request._send_json = lambda code, payload: result.append((code, payload))
        request.do_POST()
        code, payload = result[0]
        assert code == expected and payload["ok"] == (expected == 200), result
        return payload

    row = dict(id="x", locale="es-ES", source="", target="Hola 👋", max_chars="6")
    assert post(row, 200)["issue_count"] == 0
    assert post(dict(row, max_chars="5"), 200)["by_check"] == {"length_limit": 1}
    for key in ("source", "target", "id"):
        limit = 40 if key == "id" else 2000
        post({**row, key: "👋" * limit}, 200)
        result = post({**row, key: "👋" * (limit + 1)}, 400)
        assert str(limit) in result["error"]
    for rows in ([row, row], [dict(row, id="CUSTOM-002"), {"target": "Hola"}],
                 [row, None], [], [row] * 101):
        post(dict(mode="batch", rows=rows), 400)
    post(dict(mode="batch", rows=[row, dict(row, id="y", source="x" * 2001)]), 400)
    assert post(dict(mode="batch"), 200)["defect_count"] == 12
    print("PASS test_request_validation (no truncation or duplicate IDs)")


if __name__ == "__main__":
    test_compiled_json()
    test_python_serverless_core_parity_and_consolidation()
    test_python_serverless_ciara_111_rules()
    test_request_validation()
    print("\nALL INTEGRITY CHECKS PASSED.")
