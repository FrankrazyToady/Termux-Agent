require("dotenv").config();

const fs = require("fs-extra");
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
console.log("Thinking...");

const response =
  await client.chat.completions.create({
    model: "openrouter/free",
    messages: [
      {
        role: "system",
        content:
          "You are an expert software engineer. Return only valid JavaScript code without markdown code fences."
      },
      {
        role: "user",
        content: task
      }
    ]
  });

const code =
  response.choices[0].message.content;

await fs.ensureDir("projects");

await fs.writeFile(
  "projects/generated.js",
  code
);

console.log(
  "Generated: projects/generated.js"
);

await git.add(".");

try {
  await git.commit(
    `AI Task: ${task}`
  );
} catch (err) {
  console.log(
    "Nothing new to commit."
  );
}

await git.push(
  "origin",
  "main"
);

console.log(
  "Committed and pushed to GitHub."
);

} catch (error) {
console.error(
"Agent Error:",
error.message
);
}
}

run();
