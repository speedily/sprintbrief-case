# SprintBrief Case — UiPath AgentHack 2026

**Track 1: UiPath Maestro Case** · [UiPath AgentHack](https://uipath-agenthack.devpost.com/)

Orchestrate end-of-sprint leadership updates on **UiPath Maestro Case**: collect GitHub delivery data, draft the narrative, route to a manager for approval, publish to Slack.

| | |
|---|---|
| **Author** | [Abhishek Jha](https://www.abhishekjha.com) |
| **Hackathon** | UiPath AgentHack — Track 1 Maestro Case |
| **Data source** | **GitHub** REST API (merged PRs + issues) |

## Problem → solution

| Before | After |
|--------|-------|
| Manager spends 1–2 h writing sprint updates | **Maestro Case** runs Collect → Draft → Review → Publish |
| Leadership ignores raw exports | Structured **Shipped · Learned · Next** narrative |
| One-shot AI with no governance | **Human approval** in Action Center on UiPath |

## UiPath components

- **Maestro Case** — stage orchestration, exceptions, audit trail
- **HTTP Request / API Workflow** — GitHub + OpenAI calls
- **Action Center** — manager review (human-in-the-loop)
- **Integration Service / HTTP** — Slack publish
- **Cursor** — repo, prompts, scripts (bonus judging points)

## 1-hour build

See **[FAST-PATH.md](./FAST-PATH.md)** — step-by-step Maestro Case in Automation Cloud UI.

## Local scripts (test before UiPath wiring)

```bash
cp .env.example .env
# fill GITHUB_TOKEN, GITHUB_OWNER, GITHUB_REPO, OPENAI_API_KEY

npm run collect          # fetch live GitHub sprint JSON
npm run demo             # draft from sample data
```

## Repo layout

```
├── FAST-PATH.md           ← 60-min Maestro build guide
├── agents/draft-prompt.md ← LLM prompt (paste into OpenAI HTTP step)
├── demo/                  ← sample sprint JSON
├── integrations/github.md ← GitHub API for Maestro HTTP tasks
├── scripts/               ← local collect + draft (mirror UiPath steps)
└── docs/architecture.md
```

## Architecture

```mermaid
flowchart LR
  T[Trigger] --> C[Maestro Case]
  C --> S1[Collect GitHub]
  S1 --> S2[Draft OpenAI]
  S2 --> S3[Review Action Center]
  S3 -->|Approved| S4[Publish Slack]
  S3 -->|Edits| S2
  S1 -->|No data| E[Human task]
  E --> S2
```

## License

MIT
