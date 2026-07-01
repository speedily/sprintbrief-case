# Project Brief — SprintBrief Case (proposed)

## One-line pitch

**SprintBrief Case** orchestrates end-of-sprint leadership updates on UiPath Maestro Case — agents collect delivery data, draft the narrative, and route to a manager for approval before publishing to Slack.

## Recommended track

**Track 1: UiPath Maestro Case**

Why not BPMN: sprint reviews have **exceptions** (missing data, manager rejects draft, scope changes mid-sprint). Case management fits better than a fixed BPMN sequence.

Why not Test Cloud: project is operational automation, not testing-focused.

---

## Business problem

Engineering managers spend 1–2 hours per sprint writing updates for leadership. Raw Jira/GitLab exports are ignored. Generic AI drafts are not grounded in what actually shipped.

## Solution

A **Maestro Case** per sprint review request:

| Stage | Actor | Action |
|-------|-------|--------|
| **Intake** | Trigger (schedule / form / API) | Open case with project, date range, requester |
| **Collect** | RPA + Agent | Pull merged items from GitLab/Jira/Azure DevOps |
| **Draft** | LLM Agent (external or Agent Builder) | Generate Shipped · Learned · Next narrative |
| **Review** | Human (manager) | Approve, request edits, or reject |
| **Publish** | RPA / API Workflow | Post to Slack, email, or Confluence |
| **Exception** | Case branch | Missing integrations → human task; low data → warn + continue |

## UiPath components (planned)

| Component | Role |
|-----------|------|
| **Maestro Case** | Stage orchestration, human tasks, exceptions |
| **Agent Builder** or **API Workflows** | Narrative generation step |
| **RPA** | Login to GitLab/Jira, export sprint data (if no API) |
| **Integration Service / HTTP** | REST APIs for GitLab, Slack |
| **Action Center** | Manager approval UI |
| **UiPath for Coding Agents (Cursor)** | Build agents, workflows, documentation (bonus points) |

External (allowed): OpenAI/Anthropic API, optional LangChain agent for drafting — **orchestrated by Maestro**.

---

## Differentiation vs SprintStory (GitLab hackathon)

| SprintStory (GitLab) | SprintBrief Case (UiPath) |
|----------------------|---------------------------|
| GitLab Orbit + AI Catalog flow | **Maestro Case** with stages + human approval |
| Single-shot generation | **Exception paths**, reject/edit loop |
| GitLab-only | **Multi-source** (GitLab, Jira, ADO) via RPA/API |
| No governance layer | **UiPath** as enterprise control plane |

Reuse: narrative template logic, section structure (Shipped/Learned/Next), demo data patterns from `sprintstory/`.

---

## MVP scope (7-week hackathon)

**Week 1–2:** UiPath Labs access, Maestro Case skeleton, mock data  
**Week 3–4:** GitLab REST collector + draft agent + human review stage  
**Week 5:** Slack publish + one exception path (empty sprint data)  
**Week 6:** Video, deck, GitHub README, Devpost  
**Week 7:** Polish, feedback survey, submit

**Out of scope for MVP:** Multi-tenant, PDF export, full Jira/ADO connectors (stub one extra source if time).

---

## Demo video storyboard (≤ 5 min)

| Time | Show |
|------|------|
| 0:00–0:45 | Problem + Case overview in Maestro |
| 0:45–2:00 | Trigger case → collect → draft (UiPath Cloud) |
| 2:00–3:00 | Manager approval in Action Center → edit loop |
| 3:00–4:00 | Publish to Slack + exception path (no data) |
| 4:00–4:45 | Architecture: Maestro + agents + Cursor build footage |
| 4:45–5:00 | Impact + repo link |

---

## Open decisions

- [ ] Confirm UiPath Labs access email received
- [ ] GitLab vs Jira as primary data source for demo
- [ ] Agent Builder vs external Python/LangChain agent for draft step
- [ ] GitHub org/repo name (public required)
