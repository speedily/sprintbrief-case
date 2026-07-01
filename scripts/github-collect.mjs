#!/usr/bin/env node
/**
 * Collect sprint data from GitHub REST API.
 * UiPath Maestro can mirror these calls with HTTP Request service tasks.
 */
import { readFileSync, writeFileSync } from "node:fs";

function loadEnv() {
  try {
    const raw = readFileSync(".env", "utf8");
    for (const line of raw.split("\n")) {
      const m = line.match(/^([A-Z_]+)=(.*)$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
    }
  } catch {
    /* optional .env */
  }
}

loadEnv();

const token = process.env.GITHUB_TOKEN;
const owner = process.env.GITHUB_OWNER;
const repo = process.env.GITHUB_REPO;
const startDate = process.env.SPRINT_START ?? "2026-06-01";
const endDate = process.env.SPRINT_END ?? new Date().toISOString().slice(0, 10);

if (!token || !owner || !repo) {
  console.error("Set GITHUB_TOKEN, GITHUB_OWNER, GITHUB_REPO in .env");
  process.exit(1);
}

const headers = {
  Accept: "application/vnd.github+json",
  Authorization: `Bearer ${token}`,
  "X-GitHub-Api-Version": "2022-11-28",
};

async function gh(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`${path} → ${res.status} ${await res.text()}`);
  return res.json();
}

function inWindow(iso, start, end) {
  if (!iso) return false;
  const d = iso.slice(0, 10);
  return d >= start && d <= end;
}

const [pulls, issues] = await Promise.all([
  gh(`/repos/${owner}/${repo}/pulls?state=closed&per_page=100&sort=updated&direction=desc`),
  gh(`/repos/${owner}/${repo}/issues?state=all&per_page=100&sort=updated&direction=desc`),
]);

const mergedPrs = pulls
  .filter((p) => p.merged_at && inWindow(p.merged_at, startDate, endDate))
  .map((p) => ({
    number: p.number,
    title: p.title,
    url: p.html_url,
    mergedAt: p.merged_at,
    labels: p.labels.map((l) => l.name),
  }));

const realIssues = issues.filter((i) => !i.pull_request);

const closedIssues = realIssues
  .filter((i) => i.state === "closed" && inWindow(i.closed_at, startDate, endDate))
  .map((i) => ({
    number: i.number,
    title: i.title,
    url: i.html_url,
    closedAt: i.closed_at,
    labels: i.labels.map((l) => l.name),
  }));

const openIssues = realIssues
  .filter((i) => i.state === "open")
  .map((i) => ({
    number: i.number,
    title: i.title,
    url: i.html_url,
    labels: i.labels.map((l) => l.name),
  }));

const bundle = {
  projectPath: `${owner}/${repo}`,
  sprintLabel: `Sprint ${startDate} → ${endDate}`,
  startDate,
  endDate,
  mergedPrs,
  closedIssues,
  openIssues,
  collectedAt: new Date().toISOString(),
};

const out = process.argv[2] ?? "demo/github-sprint-live.json";
writeFileSync(out, JSON.stringify(bundle, null, 2));
console.log(JSON.stringify(bundle, null, 2));
console.error(`\nWrote ${out} — ${mergedPrs.length} PRs, ${closedIssues.length} closed, ${openIssues.length} open`);
