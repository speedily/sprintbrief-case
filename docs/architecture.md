# Architecture — SprintBrief Case

## High-level flow

```mermaid
flowchart LR
  T[Trigger] --> C[Case: Sprint Review]
  C --> S1[Stage: Collect]
  S1 --> S2[Stage: Draft]
  S2 --> S3[Stage: Review]
  S3 -->|Approved| S4[Stage: Publish]
  S3 -->|Needs edits| S2
  S3 -->|Rejected| X[Case closed]
  S1 -->|No data| E[Exception: Human task]
  E --> S2
  S4 --> Done[Slack]
```

## Case stages

### 1. Collect

- **Input:** `githubOwner`, `githubRepo`, `sprintStart`, `sprintEnd`
- **Automation:** HTTP Request to GitHub REST (`/pulls`, `/issues`)
- **Output:** JSON `{ mergedPrs, closedIssues, openIssues }`
- **Exception:** Empty data → human task to add context

### 2. Draft

- **Agent:** HTTP POST to OpenAI (or Agent Builder / API Workflow)
- **Prompt:** `agents/draft-prompt.md`
- **Output:** `{ headline, shippedForUsers, learned, nextSprint, slackMarkdown }`

### 3. Review (human-in-the-loop)

- **Action Center** task for engineering manager
- **Options:** Approve · Request edits · Reject
- **Loop:** Edits → re-run Draft with manager notes

### 4. Publish

- **HTTP POST** to Slack webhook with `slackMarkdown`
- **Close case** with audit trail in Maestro

## UiPath vs external

| Layer | Technology |
|-------|------------|
| Orchestration | **Maestro Case** |
| Human tasks | **Action Center** |
| Data fetch | UiPath **HTTP Request** → GitHub API |
| Narrative | **HTTP Request** → OpenAI (prompt in repo) |
| Publish | **HTTP Request** → Slack webhook |
| Repo / prompts | Built with **Cursor** |

UiPath coordinates all steps — OpenAI is a **task inside the case**, not the orchestrator.
