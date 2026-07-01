# Setup — UiPath AgentHack

## 1. Register

1. Join [UiPath AgentHack on Devpost](https://uipath-agenthack.devpost.com/)
2. Pick **Track 1: UiPath Maestro Case**
3. Team size 1–4 (solo is fine)

## 2. UiPath Labs access

1. One team rep submits the **UiPath Labs access form** (link on Devpost Resources tab)
2. Wait ~3 business days for Automation Cloud credentials email
3. Log in to **UiPath Automation Cloud** (tenant URL from email)

## 3. Enablement checklist

- [ ] Automation Cloud tenant accessible
- [ ] Maestro enabled in tenant
- [ ] Agent Builder or API Workflows available
- [ ] Integration Service / HTTP activities for GitLab + Slack
- [ ] Action Center configured for human review tasks
- [ ] (Optional) UiPath for Coding Agents — connect Cursor per UiPath docs

## 4. Local folder usage

| Folder | Purpose |
|--------|---------|
| `maestro/` | Export case definition JSON/XML from Maestro designer |
| `agents/` | Prompt templates, agent config, API workflow OpenAPI specs |
| `integrations/` | Sample GitLab/Slack payloads, env var list |
| `demo/` | Mock sprint JSON for testing without live GitLab |
| `docs/` | Architecture diagrams, runbooks |

## 5. Secrets (never commit)

Create `.env` locally (gitignored):

```bash
# GitLab (reuse SprintStory token scopes: read_api)
GITLAB_TOKEN=
GITLAB_PROJECT_PATH=group/project

# Slack incoming webhook or bot token
SLACK_WEBHOOK_URL=

# LLM (if external agent)
OPENAI_API_KEY=
# or ANTHROPIC_API_KEY=

# UiPath (from Automation Cloud)
UIPATH_ORCHESTRATOR_URL=
UIPATH_CLIENT_ID=
UIPATH_CLIENT_SECRET=
UIPATH_FOLDER_ID=
```

Store production secrets in **UiPath Orchestrator Assets**, not in GitHub.

## 6. GitHub repo (submission requirement)

Before submit:

- [ ] Public GitHub repo (MIT or Apache 2.0)
- [ ] README lists every UiPath component used
- [ ] Setup instructions reproducible by a judge
- [ ] Note: coding agents (Cursor) used — for bonus points

## 7. Submission pack

| Item | Where |
|------|--------|
| Devpost page | devpost.com |
| Video ≤ 5 min | YouTube/Vimeo — show Automation Cloud running |
| GitHub | public repo link |
| Deck | Google Drive / OneDrive — anyone with link can view |
| Track | Maestro Case selected on Devpost |
