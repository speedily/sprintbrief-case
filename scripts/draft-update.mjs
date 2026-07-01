#!/usr/bin/env node
/**
 * Draft leadership sprint update from GitHub sprint JSON.
 * UiPath Maestro can call OpenAI with the same prompt via HTTP Request.
 */
import { readFileSync } from "node:fs";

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

const inputPath = process.argv[2] ?? "demo/github-sprint-sample.json";
const reviewNotes = process.argv[3] ?? "";
const apiKey = process.env.OPENAI_API_KEY;
const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

if (!apiKey) {
  console.error("Set OPENAI_API_KEY in .env");
  process.exit(1);
}

const sprint = JSON.parse(readFileSync(inputPath, "utf8"));
const systemPrompt = readFileSync("agents/draft-prompt.md", "utf8").split("User:")[0].replace("System:\n", "").trim();
const userPrompt = `Sprint window: ${sprint.startDate} to ${sprint.endDate}
Project: ${sprint.projectPath}

Sprint data:
${JSON.stringify(sprint, null, 2)}

Manager edit notes (if any):
${reviewNotes || "(none)"}`;

const res = await fetch("https://api.openai.com/v1/chat/completions", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: systemPrompt + "\n\nRespond with valid JSON only." },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.3,
  }),
});

if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}

const data = await res.json();
const draft = JSON.parse(data.choices[0].message.content);
console.log(JSON.stringify(draft, null, 2));
