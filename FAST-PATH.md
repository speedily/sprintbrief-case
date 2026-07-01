# 1-Hour Fast Path — SprintBrief Case (UiPath AgentHack)

**Goal:** Recordable demo in ~60 minutes. UiPath orchestrates; GitHub is the data source.

## Fastest build method (ranked)

| Method | Time | Use when |
|--------|------|----------|
| **Maestro Case in Automation Cloud UI** | ~45 min | **Do this now** — hackathon MVP |
| HTTP Request inside Maestro service tasks | included | GitHub + OpenAI + Slack — no RPA |
| Action Center User Task | ~10 min | Human approval (required for judging) |
| UiPath CLI (`uip solution pack/publish/deploy`) | 30+ min first time | CI / second iteration — **not** hour-1 |
| `@uipath/uipath-typescript` SDK | optional | Trigger case from script after case exists |

**Do NOT spend hour 1 on CLI or Studio RPA.** Build the Case in the browser.

---

## Minute-by-minute (60 min)

### 0–5 min — Secrets in Orchestrator

Automation Cloud → **Orchestrator → Assets** (folder: Shared or your folder):

| Asset name | Type | Value |
|------------|------|-------|
| `GitHubToken` | Credential | GitHub PAT (`repo` read) |
| `OpenAIApiKey` | Credential | OpenAI key |
| `SlackWebhookUrl` | Text | Incoming webhook URL |

Note your **folder name** and **tenant URL**.

### 5–15 min — Create Maestro Case

1. Automation Cloud → **Maestro** → **Create Case**
2. Name: `SprintBrief Case`
3. Add case variables:
   - `githubOwner` (string)
   - `githubRepo` (string)
   - `sprintStart` (string)
   - `sprintEnd` (string)
   - `sprintJson` (string)
   - `draftJson` (string)
   - `slackMarkdown` (string)
   - `approved` (boolean)

### 15–25 min — Stage 1: Collect (Service task → HTTP)

Add **Service task** → **Start and wait for API workflow** OR use inline **HTTP Request** (if available in your tenant):

**Request 1 — closed PRs**
```
GET https://api.github.com/repos/{githubOwner}/{githubRepo}/pulls?state=closed&per_page=50
Headers:
  Authorization: Bearer {GitHubToken}
  Accept: application/vnd.github+json
```

**Request 2 — issues**
```
GET https://api.github.com/repos/{githubOwner}/{githubRepo}/issues?state=all&per_page=100
```

Filter merged PRs + closed/open issues by date window → assign to `sprintJson`.

**Exception branch:** if `mergedPrs` empty → **User task** “Add manual sprint notes” → merge into `sprintJson`.

Test locally first: `npm run collect` (see repo scripts).

### 25–35 min — Stage 2: Draft (Service task → HTTP OpenAI)

**POST** `https://api.openai.com/v1/chat/completions`

Body (use prompt from `agents/draft-prompt.md`):
```json
{
  "model": "gpt-4o-mini",
  "response_format": { "type": "json_object" },
  "messages": [
    { "role": "system", "content": "<paste system prompt from agents/draft-prompt.md>" },
    { "role": "user", "content": "Sprint data:\n{{sprintJson}}" }
  ]
}
```

Parse response → set `draftJson`, `slackMarkdown`.

Test locally: `npm run demo`

### 35–45 min — Stage 3: Review (User task — human-in-the-loop)

1. Add **User task** → **Create action app task**
2. Simple Action App form:
   - Display `slackMarkdown` (read-only text)
   - Buttons: **Approve** | **Request edits** (text field)
3. On **Request edits** → loop back to Draft with manager notes appended
4. On **Reject** → close case
5. On **Approve** → set `approved = true`

This is what judges want to see in the video.

### 45–55 min — Stage 4: Publish (Send task)

**Send task** → **Execute connector activity** (Slack) OR HTTP POST to webhook:

```
POST {SlackWebhookUrl}
Body: { "text": "{{slackMarkdown}}" }
```

Close case.

### 55–60 min — Test run

1. Start case manually with your repo: `owner=speedily`, `repo=sprintbrief-case`, dates = last 2 weeks
2. Complete Action Center task as manager
3. Confirm Slack message

---

## Video shot list (≤ 5 min)

| Time | Show |
|------|------|
| 0:00–0:30 | Problem: sprint updates take hours |
| 0:30–1:00 | Maestro Case diagram (Collect → Draft → Review → Publish) |
| 1:00–2:30 | Trigger case → GitHub collect → draft appears |
| 2:30–3:30 | **Action Center** — approve or request edits |
| 3:30–4:15 | Slack publish + exception path (empty sprint) |
| 4:15–4:45 | GitHub repo + “built with Cursor” footage |
| 4:45–5:00 | Impact: 2 hours → 10 minutes |

---

## After hour 1 (optional)

```bash
npm install -g @uipath/cli
uip login --client-id $UIPATH_CLIENT_ID --client-secret $UIPATH_CLIENT_SECRET
uip tools install solution
# pack/publish/deploy when you have a .uipx solution from Studio
```

SDK trigger (after case is deployed):
```bash
npm install @uipath/uipath-typescript
# see scripts/ (add trigger-case.mjs when case ID is known)
```

---

## Submission checklist

- [ ] Case runs in Automation Cloud (shown in video)
- [ ] Human-in-the-loop in Action Center
- [ ] Public GitHub repo (this repo)
- [ ] README lists UiPath components
- [ ] Devpost + deck + video ≤ 5 min
