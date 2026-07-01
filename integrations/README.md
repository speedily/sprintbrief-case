# Integrations

Primary data source: **GitHub REST** — see [github.md](./github.md).

Local test scripts mirror the same API calls UiPath Maestro HTTP tasks will make:

```bash
npm run collect
npm run draft demo/github-sprint-sample.json
```

Store secrets in **UiPath Orchestrator Assets**, not in GitHub.
