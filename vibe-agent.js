require("dotenv").config();

const fs = require("fs-extra");
const path = require("path");
const OpenAI = require("openai");
const simpleGit = require("simple-git");

const git = simpleGit();

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1"
});

const task = process.argv.slice(2).join(" ");

async function run() {
  if (!task) {
    console.log('Usage: node vibe-agent.js "your task"');
    process.exit(0);
  }

  try {
    console.log("Generating project...");

    const response =
      await client.chat.completions.create({
        model: "openrouter/free",
        messages: [
          {
            role: "system",
            content: `
Return ONLY valid JSON.

Format:

{
  "projectName": "project-name",
  "files": {
    "index.html": "...",
    "style.css": "...",
    "script.js": "...",
    "README.md": "..."
  }
}

No markdown.
No explanations.
Only JSON.
`
          },
          {
            role: "user",
            content: task
          }
        ]
      });

    const raw =
      response.choices[0].message.content.trim();

    const project =
      JSON.parse(raw);

    const projectDir =
      path.join(
        "projects",
        project.projectName ||
        "generated-project"
      );

    await fs.ensureDir(projectDir);

    for (const [fileName, content]
      of Object.entries(project.files)) {

      const filePath =
        path.join(projectDir, fileName);

      await fs.outputFile(
        filePath,
        content
      );

      console.log(
        `Created ${fileName}`
      );
    }

    await git.add(".");

    try {
      await git.commit(
        `AI Project: ${task}`
      );
    } catch {
      console.log(
        "No changes to commit."
      );
    }

    await git.push(
      "origin",
      "main"
    );

    console.log(
      `Project saved: ${projectDir}`
    );

  } catch (err) {
    console.error(
      "Error:",
      err.message
    );
  }
}

run();