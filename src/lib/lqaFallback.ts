import type {
  GlossaryEntry,
  LqaCheckResponse,
  LqaConsolidatedDefect,
  LqaIssue,
  LqaProfile,
  LqaRules,
} from "@/types/novachat";

export interface CheckerInputRow {
  id: string;
  locale: string;
  source: string;
  target: string;
  max_chars: string;
}

const PLACEHOLDER_RE = /\{[a-zA-Z_][a-zA-Z0-9_]*\}|%(?:\d+\$)?[sd]/g;

const ESTIMADO_ADDRESSEE_PATTERN =
  "(?:clientes?|clients?|usuari(?:o|os|s)?|suscriptor(?:es)?|subscriptors?|lector(?:es)?|lectors?|miembros?|membres?|\\{name\\})(?![\\p{L}\\p{N}_])";

const URL_RE = /\b(?:https?:\/\/|www\.)[^\s<>"«»“”¿¡]+/gi;
const URL_TAIL_CHARS = "?!.,:;…)]}'’";

const VERBAL_GUARD_CA_RE =
  /(?<![\p{L}\p{N}_])(?:si|jo|quan|ho|no|com|el|ja|també)\s+$/iu;

function stripInternalUrlPunctuation(text: string): string {
  return text.replace(URL_RE, (url) => {
    let idx = url.length;
    while (idx > 0 && URL_TAIL_CHARS.includes(url[idx - 1])) {
      idx -= 1;
    }
    return " " + url.slice(idx);
  });
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasWord(text: string, term: string): boolean {
  const re = new RegExp(
    `(?<![\\p{L}\\p{N}_])${escapeRegex(term)}(?![\\p{L}\\p{N}_])`,
    "iu"
  );
  return re.test(text);
}

function findWordSpans(text: string, term: string): Array<[number, number]> {
  const re = new RegExp(
    `(?<![\\p{L}\\p{N}_])${escapeRegex(term)}(?![\\p{L}\\p{N}_])`,
    "giu"
  );
  const spans: Array<[number, number]> = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    spans.push([m.index, m.index + m[0].length]);
  }
  return spans;
}

function hasPattern(text: string, pattern: string): boolean {
  const re = new RegExp(
    `(?<![\\p{L}\\p{N}_])(?:${pattern})(?![\\p{L}\\p{N}_])`,
    "iu"
  );
  return re.test(text);
}

function findPlaceholders(text: string): string[] {
  const matches = text.match(PLACEHOLDER_RE);
  if (!matches) return [];
  const positional = matches.filter((t) => t === "%s" || t === "%d");
  const named = matches.filter((t) => t !== "%s" && t !== "%d").sort();
  return [...positional, ...named];
}

function makeIssue(
  row: CheckerInputRow,
  check: string,
  mqm_category: string,
  severity: "Critical" | "Major" | "Minor",
  message: string
): LqaIssue {
  return {
    id: row.id,
    locale: row.locale,
    check,
    mqm_category,
    severity,
    message,
    target: row.target,
  };
}

function formatPyList(items: string[]): string {
  return `[${items.map((x) => `'${x}'`).join(", ")}]`;
}

export function consolidateIssues(issues: LqaIssue[]): LqaConsolidatedDefect[] {
  const priority: Record<string, number> = { Minor: 1, Major: 2, Critical: 3 };
  const sorted = [...issues].sort(
    (a, b) => (priority[b.severity] ?? 0) - (priority[a.severity] ?? 0)
  );
  const groups: LqaConsolidatedDefect[] = [];

  for (const item of sorted) {
    if (item.check === "glossary") {
      const match = groups.find(
        (g) =>
          g.id === item.id &&
          (g.check === "untranslated" ||
            ((g.check === "castilianism" || g.check === "catalan_in_es") &&
              g.target.trim().toLowerCase() ===
                (g.message.split(": ").pop() ?? "").toLowerCase()))
      );
      if (match) {
        match.signals.push(item.check);
        continue;
      }
    }
    groups.push({ ...item, signals: [item.check] });
  }
  return groups;
}

// Match Python len(str), including non-BMP characters, without normalising evidence.
export function codePointLength(text: string): number {
  return Array.from(text).length;
}

export class AuditInputError extends Error {}

export function validateAuditRows(rows: CheckerInputRow[]) {
  if (!rows.length || rows.length > 100) {
    throw new AuditInputError("Provide 1 to 100 rows per batch.");
  }
  const seen = new Set<string>();
  rows.forEach((row, i) => {
    if (!row.id.trim() || codePointLength(row.id) > 40 || seen.has(row.id)) {
      throw new AuditInputError('Row ' + (i + 1) + ': use a unique ID of 1 to 40 characters.');
    }
    seen.add(row.id);
    for (const field of ["source", "target"] as const) {
      const n = codePointLength(row[field]);
      if (n > 2000) {
        throw new AuditInputError('Row ' + (i + 1) + ': ' + field + ' has ' + n + ' characters (maximum 2000).');
      }
    }
    const limit = row.max_chars.trim();
    if (limit && (!/^\d{1,16}$/.test(limit) || !Number.isSafeInteger(Number(limit)))) {
      throw new AuditInputError("Max chars must be a non-negative integer or empty.");
    }
  });
}

export function runLocalLqaFallback(
  rows: CheckerInputRow[],
  glossary: GlossaryEntry[],
  rules: LqaRules,
  profile: LqaProfile = "core"
): LqaCheckResponse {
  validateAuditRows(rows);
  const t0 = performance.now();
  const issues: LqaIssue[] = [];
  const sortedGlossary = [...glossary].sort((a, b) => b.en.length - a.en.length);

  for (const row of rows) {
    const tgtClean = row.target.trim();
    if (tgtClean === "") {
      issues.push(
        makeIssue(row, "missing_translation", "Accuracy", "Major", "Empty target")
      );
      continue;
    }

    const srcClean = row.source.trim();
    const hasSource = srcClean !== "";

    if (hasSource) {
      const srcPh = findPlaceholders(row.source);
      const tgtPh = findPlaceholders(row.target);
      if (
        srcPh.length !== tgtPh.length ||
        srcPh.some((v, idx) => v !== tgtPh[idx])
      ) {
        issues.push(
          makeIssue(
            row,
            "placeholder_mismatch",
            "Accuracy",
            "Major",
            `Source has ${formatPyList(srcPh)}, target has ${formatPyList(tgtPh)}`
          )
        );
      }
    }

    if (row.max_chars && row.max_chars.trim() !== "") {
      const limit = Number.parseInt(row.max_chars, 10);
      const length = codePointLength(row.target);
      if (Number.isFinite(limit) && limit > 0 && length > limit) {
        issues.push(
          makeIssue(
            row,
            "length_limit",
            "UX clarity",
            "Major",
            `${length} chars, limit is ${limit} (+${length - limit})`
          )
        );
      }
    }

    const gTerms = rules.gendered_terms[row.locale] ?? [];
    const foundGendered = gTerms.filter((t) => {
      if (t.toLowerCase().startsWith("estim")) {
        const re = new RegExp(
          `(?:^|[\\s¡¿,;:\\(\\["'«])${escapeRegex(t)}\\s+${ESTIMADO_ADDRESSEE_PATTERN}`,
          "iu"
        );
        return re.test(row.target);
      }
      return hasWord(row.target, t);
    });
    if (foundGendered.length > 0) {
      issues.push(
        makeIssue(
          row,
          "gendered_language",
          "Cultural / dialectal appropriateness",
          "Major",
          `Masculine generic found: ${foundGendered.join(", ")}`
        )
      );
    }

    if (hasSource) {
      const srcLower = srcClean.toLowerCase();
      const approvedIdentical = glossary.some((e) => {
        const locVal =
          row.locale === "es-ES"
            ? e["es-ES"]
            : row.locale === "ca-ES"
            ? e["ca-ES"]
            : "";
        return (
          e.en.toLowerCase() === srcLower && locVal.toLowerCase() === srcLower
        );
      });
      if (
        srcClean === tgtClean &&
        !rules.allow_identical.includes(srcClean) &&
        !approvedIdentical
      ) {
        issues.push(
          makeIssue(
            row,
            "untranslated",
            "Accuracy",
            "Major",
            "Target is identical to source"
          )
        );
      }

      const occupied: Array<[number, number]> = [];
      for (const entry of sortedGlossary) {
        const approved =
          row.locale === "es-ES"
            ? entry["es-ES"]
            : row.locale === "ca-ES"
            ? entry["ca-ES"]
            : "";
        if (!approved || !entry.en) continue;
        const spans = findWordSpans(row.source, entry.en).filter(
          ([s, e]) => !occupied.some(([a, b]) => a < e && s < b)
        );
        occupied.push(...spans);
        if (spans.length === 0) continue;

        const customPattern =
          row.locale === "es-ES" ? entry.es_match : entry.ca_match;
        const matched = customPattern
          ? hasPattern(row.target, customPattern)
          : hasWord(row.target, approved);
        if (!matched) {
          issues.push(
            makeIssue(
              row,
              "glossary",
              "Terminology",
              "Minor",
              `'${entry.en}' should be '${approved}'`
            )
          );
        }
      }
    }

    if (row.locale === "es-ES") {
      const clean = stripInternalUrlPunctuation(row.target);
      const qClose = (clean.match(/[?]+/g) ?? []).length;
      const qOpen = (clean.match(/¿/g) ?? []).length;
      if (qClose > qOpen) {
        issues.push(
          makeIssue(
            row,
            "missing_inverted_mark",
            "Fluency",
            "Minor",
            "Question without opening '¿'"
          )
        );
      }
      const exClose = (clean.match(/!+/g) ?? []).length;
      const exOpen = (clean.match(/¡/g) ?? []).length;
      if (exClose > exOpen) {
        issues.push(
          makeIssue(
            row,
            "missing_inverted_mark",
            "Fluency",
            "Minor",
            "Exclamation without opening '¡'"
          )
        );
      }

      const caInEs = (rules.catalan_ui_terms_in_es ?? []).filter((w) =>
        hasWord(row.target, w)
      );
      if (caInEs.length > 0) {
        issues.push(
          makeIssue(
            row,
            "catalan_in_es",
            "Cultural / dialectal appropriateness",
            "Major",
            `Catalan term in es-ES text: ${caInEs.join(", ")}`
          )
        );
      }
    }

    if (row.locale === "ca-ES") {
      if (/l[.•-]l/i.test(row.target)) {
        issues.push(
          makeIssue(
            row,
            "punt_volat",
            "Fluency",
            "Minor",
            "Wrong middle dot: use 'l·l'"
          )
        );
      }
      const obsolete = (rules.obsolete_diacritics_ca ?? []).filter((w) =>
        hasWord(row.target, w)
      );
      if (obsolete.length > 0) {
        issues.push(
          makeIssue(
            row,
            "obsolete_diacritic",
            "Fluency",
            "Minor",
            `Pre-2016 diacritic (IEC reform): ${obsolete.join(", ")}`
          )
        );
      }
      const foundCast = (rules.castilianisms_ca ?? []).filter((w) =>
        hasWord(row.target, w)
      );
      if (foundCast.length > 0) {
        issues.push(
          makeIssue(
            row,
            "castilianism",
            "Cultural / dialectal appropriateness",
            "Major",
            `Castilianized form: ${foundCast.join(", ")}`
          )
        );
      }
      for (const ctxRule of rules.contextual_castilianisms_ca ?? []) {
        // Replace Python \b around accented chars safely in Unicode JS regex
        const re = new RegExp(
          ctxRule.pattern
            .replace(/\\b(?=\()/g, "(?<![\\p{L}\\p{N}_])")
            .replace(/\\b(?=pago|fallo)/g, "(?<![\\p{L}\\p{N}_])")
            .replace(/\\b/g, "(?![\\p{L}\\p{N}_])"),
          "giu"
        );
        let hit: RegExpExecArray | null = null;
        let m: RegExpExecArray | null;
        while ((m = re.exec(row.target)) !== null) {
          const prefix = row.target.slice(0, m.index);
          const startsWithHomograph = /^(?:pago|fallo)(?![\p{L}\p{N}_])/iu.test(
            m[0]
          );
          if (!VERBAL_GUARD_CA_RE.test(prefix) || !startsWithHomograph) {
            hit = m;
            break;
          }
        }
        if (hit) {
          const hint = ctxRule.suggestion ? ` (use '${ctxRule.suggestion}')` : "";
          issues.push(
            makeIssue(
              row,
              "castilianism",
              "Cultural / dialectal appropriateness",
              "Major",
              `Contextual Castilianism: '${hit[0]}'${hint}`
            )
          );
        }
      }
    }

    if (row.target.includes("  ")) {
      issues.push(
        makeIssue(row, "double_space", "Fluency", "Minor", "Double space in target")
      );
    }
    if (row.target !== row.target.trim()) {
      issues.push(
        makeIssue(
          row,
          "edge_whitespace",
          "Fluency",
          "Minor",
          "Leading or trailing whitespace"
        )
      );
    }
  }

  const defects = consolidateIssues(issues);
  const flaggedIds = new Set(issues.map((i) => i.id));
  const by_severity = { Critical: 0, Major: 0, Minor: 0 };
  const defect_by_severity = { Critical: 0, Major: 0, Minor: 0 };
  const by_check: Record<string, number> = {};

  for (const iss of issues) {
    by_severity[iss.severity] += 1;
    by_check[iss.check] = (by_check[iss.check] ?? 0) + 1;
  }
  for (const d of defects) {
    defect_by_severity[d.severity] += 1;
  }

  return {
    ok: true,
    engine: "ts-local-fallback",
    profile,
    glossary_terms: glossary.length,
    python_version: "local-ts-mirror",
    elapsed_ms: Math.round((performance.now() - t0) * 100) / 100,
    strings_checked: rows.length,
    flagged_strings: flaggedIds.size,
    clean_strings: rows.length - flaggedIds.size,
    issue_count: issues.length,
    defect_count: defects.length,
    by_severity,
    defect_by_severity,
    by_check,
    issues,
    defects,
  };
}

// A rejected input must not turn into a successful local audit.
// Next.js without the Python function returns 404 or 405 in local development.
export async function auditWithFallback(
  rows: CheckerInputRow[],
  glossary: GlossaryEntry[],
  rules: LqaRules,
  profile: LqaProfile,
  mode: "single" | "batch"
): Promise<LqaCheckResponse> {
  validateAuditRows(rows);
  const local = () => runLocalLqaFallback(rows, glossary, rules, profile);
  const payload = mode === "batch" ? { mode, profile, rows } : { mode, profile, row: rows[0] };
  let res: Response;
  try {
    res = await fetch("/api/lqa_check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    return local();
  }
  if (res.status === 404 || res.status === 405 || res.status >= 500) return local();
  const data = await res.json().catch(() => null);
  if (!res.ok || data?.ok === false) {
    throw new AuditInputError(data?.error || "Audit rejected (HTTP " + res.status + ").");
  }
  if (data?.ok !== true || !Array.isArray(data.issues)) return local();
  return data;
}
