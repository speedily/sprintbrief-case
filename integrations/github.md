# GitHub REST (demo data source)

UiPath Maestro **HTTP Request** service tasks call these endpoints directly.

## Auth

```
Authorization: Bearer {GitHubToken}
Accept: application/vnd.github+json
X-GitHub-Api-Version: 2022-11-28
```

Store token in Orchestrator Asset `GitHubToken`.

## Endpoints

```
GET /repos/{owner}/{repo}/pulls?state=closed&per_page=100&sort=updated&direction=desc
GET /repos/{owner}/{repo}/issues?state=all&per_page=100&sort=updated&direction=desc
```

Filter in Maestro (or pre-process in API Workflow):
- **mergedPrs:** `merged_at` within `[sprintStart, sprintEnd]`
- **closedIssues:** `state=closed`, `closed_at` in window, exclude items with `pull_request`
- **openIssues:** `state=open`, exclude PRs

## Local test (before wiring UiPath)

```bash
cp .env.example .env   # fill GITHUB_* vars
npm run collect
npm run draft demo/github-sprint-live.json
```

## Slack publish

```
POST {SlackWebhookUrl}
Content-Type: application/json

{ "text": "{{slackMarkdown}}" }
```

Orchestrator Asset: `SlackWebhookUrl`

## OpenAI draft

```
POST https://api.openai.com/v1/chat/completions
Authorization: Bearer {OpenAIApiKey}
```

Prompt: `agents/draft-prompt.md`

## UiPath components used

| Component | Role |
|-----------|------|
| **Maestro Case** | Stage orchestration |
| **HTTP Request / API Workflow** | GitHub + OpenAI calls |
| **Action Center** | Manager approval |
| **Integration Service / HTTP** | Slack publish |
