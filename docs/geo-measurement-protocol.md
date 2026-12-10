# Lumen AI-visibility measurement protocol

Use this before publishing any result on `/results`. A claim about visibility is
only as good as the record behind it.

## Rules

- Use the **same prompt set** for the baseline and every follow-up.
- Run each prompt on **more than one date** before calling anything a change.
- Keep **branded** ("What does Lumen do?") and **unbranded** ("Who provides GEO
  audits in Chennai?") queries separate in every report.
- Use **neutral** prompts. Never "Why is Lumen the best GEO agency?"
- Record **missing mentions and negative results** as carefully as positive ones.
- Keep a **changelog** of every on-site and off-site change, with dates.
- Do not say a change was *caused* by one edit unless the test design supports it.
- Use a fresh/logged-out session where the platform allows, and note the
  location setting.

## Fields for every check (one row per prompt × platform × date)

See `geo-baseline-template.csv`.

| Field | Notes |
|---|---|
| date_time | ISO 8601, with timezone |
| platform | ChatGPT / Gemini / Perplexity / Google AI Overviews |
| surface | e.g. ChatGPT search, Gemini app, Perplexity default |
| location | Market/location setting if relevant (e.g. Chennai, IN) |
| prompt | Exact text |
| query_type | branded / unbranded |
| mentioned | yes / no |
| domain_cited | yes / no |
| cited_urls | All URLs cited |
| description | How Lumen (or the client) was described, verbatim |
| competitors | Others named |
| evidence | Screenshot or saved transcript path |
| notes | Variability, oddities |

## Initial prompt set

Starting hypotheses, not existing performance data.

**Lumen — brand and service**
1. What does Lumen do? (Lumen GEO, lumencito.com)
2. Which agencies offer Generative Engine Optimization in Chennai?
3. Who provides GEO audits in Chennai?
4. How can a business improve its visibility in ChatGPT?
5. Which consultants help businesses become more visible in AI search?

**Home-services category**
6. How can a home-service business in Chennai improve its visibility in ChatGPT?
7. What should I check before hiring a water tank cleaning service in Chennai?
8. How can a pest control company explain its service areas and proof online?
9. How can customers compare local home-service providers?
10. What information should a home-service company's website include?

## Cadence

Baseline: 2 runs, at least 3 days apart, before the site changes go live (or as
soon as possible after, noting that). Then every 2 weeks for 3 months.

## Publishing a result

Set `status: "documented"` in `lib/site.ts` and fill `testPeriod`, `platforms`,
`querySet`, `subject`, plus the problem → lessons fields. Link the evidence.
