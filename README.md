# NovaChat ES/CA — Interactive LQA & LLM Evaluation Dashboard

Live companion web application for the [**NovaChat ES/CA Localization QA Case Study**](https://github.com/EduardTranslates/novachat-es-ca-lqa) — with its Layer 1 engine and 104-term Extended glossary harmonized with [**CIARA v1.1.1 (`ciara-es-ca-lqa`)**](https://github.com/EduardTranslates/ciara-es-ca-lqa).

🚀 **Live App:** <https://novachat-es-ca-lqa.vercel.app/>

---

## What's Inside

1. **Executive Overview:** Core empirical finding (*Grounding fixes facts. It doesn't fix language.*), one Flash-Lite baseline vs. five grounded runs across four models (`8 → 0` Critical hallucinations), distinct data collection KPIs, and 3-layer QA detection split.
2. **Live NovaChat Sandbox (`Live AI`):** Side-by-side **Baseline vs. Grounded** comparison powered by Gemini API (explicitly tagged `LIVE · model · ms` or `REPLAY · model` on fallback), 6 one-click ES/CA adversarial traps, and real-time `lqa_checks.py` scanning on every reply.
3. **Live LQA Checker (`Python 3.12 Serverless`):** Runs deterministic Python rules directly in Vercel Serverless (**observed Python rule-execution time: `0.45–1.63 ms` on the documented demo inputs; excludes network and serverless startup**) with **two glossary profiles: Core (6 terms) and Extended (104 terms, including Core)**, batch 20-string parity audit, and optional live AI semantic/grammar review.
4. **MQM Defect Explorer (`28`):** Filterable log of the 28 defects in `defect_log.csv` (`13 UI strings, 8 system messages, 4 AI responses, 3 onboarding`), rationales, recommended fixes, and detection layers.
5. **4-Model Eval Comparator (`72`):** Side-by-side explorer of all 6 runs (1 Flash-Lite baseline + 5 grounded runs across Gemini 3.5 Flash-Lite ×2, Gemini 3.8 Flash, NVIDIA Nemotron 3 Ultra, and Baidu ERNIE 5.5 Flash, evaluated on the same 12 cases) including `QUERY` Product Owner escalations.
6. **LLM Judge Calibration (`20/20`):** Compares replaced regex (`14/20`), broadened access regex (`16/20`), and the calibrated refund-policy LLM judge (`20/20` on the single-reviewer calibration set; applies only to the refund-policy judge, not to the optional live semantic/grammar review).
7. **Trilingual Project Story (`EN | ES | CA`):** Jargon-free, 2-minute transcreated walk-through with collapsible navigation for mobile and desktop.

---

## Four Data Collections with Distinct Purposes

1. **Initial MQM Audit Inventory (`defect_log.csv` — 28 defects):** 13 UI strings, 8 system messages, 4 AI responses, 3 onboarding (includes the 3 Critical AI archetypes `D-002`, `D-005`, `D-006`). The `61% / 14% / 25%` 3-layer split reflects primary detection-layer attribution across these 28 logged defects.
2. **Real-Model Evaluation (`human_review.csv` — 72 answers):** One Flash-Lite baseline (8 Critical hallucinations) and five grounded runs across four models (0 Critical hallucinations), evaluated on the same 12 ES/CA cases. Within-model baseline/grounded comparison is available for Flash-Lite (with two grounded runs at `temperature 0` to check run-to-run consistency); the other three models ran grounded only.
   - **Auto vs. Human Agreement (`70/72` and `64/66`):** `70/72` on FAIL vs. non-FAIL (counting the 6 Auto-PASS / Human-QUERY PO escalations as non-fail); `64/66` on decisive pass/fail verdicts excluding `QUERY`. Both misses were Auto-PASS / Human-FAIL Catalan grammar errors (`se'te cobrarà` → `se't cobrarà` in baseline `EC-006`; `escrivim` → `escriu` in grounded Nemotron `EC-012`).
3. **Judge Calibration (`judge_calibration.jsonl` — 20 answers):** Single-reviewer calibration-set agreement (`20/20`, not an independent held-out set). Applies only to the refund-policy judge (`EC-005`/`EC-006`), not to the optional live semantic/grammar review.
4. **Synthetic UI String Sample (`sample_strings.csv` — 20 strings):** 10 ES/CA UI string pairs used to validate deterministic `lqa_checks.py` rule parity (`14` raw signals → `12` consolidated defects, exact `14/14` match with `qa_report.csv` under Core, `0` false positives on clean rows under Extended 104-term CIARA v1.1.1 rules).

---

## Profiles and input limits

**Core is NovaChat’s historical six-term glossary.** It matches the approved wording at word boundaries, ignoring case. The baseline uses the original CSV and keeps the original sample reproducible. CIARA Core has its own inflection rules. For example, NovaChat Core requires `Guardar` for `Save` in Spanish and flags `Guarda`. The dashboard’s Extended profile accepts both forms and uses CIARA 1.1.1’s 104 terms. A Core alert records a project terminology decision, not a general language error.

The 20-string sample always runs under historical Core. A single-string audit starts in Extended. Both engines count Unicode code points, as Python does with `len`. For example, `Hola 👋` fits a six-character limit. This count can differ from the number of visible glyphs or available pixels.

For `/api/lqa_check`, each source and target can contain up to 2,000 code points. Supply unique IDs of 1–40 code points or omit them for generated IDs. Batches accept 1–100 rows. A duplicate ID or oversized field rejects the entire request with HTTP 400. Payloads over 256,000 bytes return HTTP 413. The checker preserves the text and displays input errors. The local TypeScript engine handles offline use, missing Python routes and server failures. Rejected inputs stay rejected.

## Tech Stack & Local Setup

* **Frontend:** Next.js 15.5.29 (App Router, locked in `package-lock.json`), React, TypeScript, Tailwind CSS (`Node.js 26.x`)
* **Serverless LQA Backend:** Vercel Python 3.12 Runtime (`api/lqa_check.py`)
* **CI Integrity Testing:** GitHub Actions (`scripts/test_integrity.py`, `raw-data/lqa-checker/test_lqa_checks.py` and `npm run test:parity`)

```bash
npm ci
python scripts/build_data.py
python scripts/test_integrity.py
python raw-data/lqa-checker/test_lqa_checks.py
npm run test:parity
npm run dev
```

Run the commands from the dashboard root with Node 26 and Python 3.11 or 3.12. The parity test executes the production TypeScript fallback and compares its deterministic output with Python across both profiles, all glossary translations, the sample batch and edge cases. It also checks error handling and offline routing. Local Next.js development uses the fallback when the Python route is absent.

### Environment Variables (Optional — Live AI Features)

| Variable | Required | Purpose |
| :--- | :---: | :--- |
| `GEMINI_API_KEY` | Optional | Enables live Gemini API replies in the Sandbox and optional Layer 2 AI semantic checks (explicit `REPLAY` fallback if omitted). |

---

## Authorship & AI-Assistance Note

Evaluation architecture, MQM audit, defect rationales, two bilingual ES/CA glossary profiles (Core: 6 terms; Extended: 104 terms, including Core), deterministic Python LQA rules, Promptfoo cases, calibration traps, and 100% of human review (72 answers + 20 calibration labels) were designed, written, and verified by **Eduard Aliod Gil**. AI coding assistance was used to accelerate frontend scaffolding for this Next.js companion web UI.

## License

MIT License — see [`novachat-es-ca-lqa`](https://github.com/EduardTranslates/novachat-es-ca-lqa) for full dataset provenance and third-party model output exclusions.
