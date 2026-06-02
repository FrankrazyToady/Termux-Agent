console.log('Usage: node vibe-agent.js "your task"');require("dotenv").config();

const fs = require("fs-extra");
const OpenAI = require("openai");
const simpleGit = require("simple-git");

const git = simpleGit();

const client = new OpenAI({
apiKey: process.env.OPENROUTER_API_KEY,
baseURL: "https://openrouter.ai/api/v1",
});

const task = process.argv.slice(2).join(" ");

async function run() {
if (!task) {
console.log('Usage: node vibe-agent.js "your task"')
;return;
}

console.log("Thinking...");

const response =
await client.chat.completions.create({
model: "openrouter/free",
messages: [
{
role: "system",
content:
"You are a coding agent. Return only the code for a single file."
},
{
role: "user",
content: task
}
]
});

const output =
response.choices[0].message.content;

await fs.writeFile(
"projects/generated.js",
output
);

console.log("Generated file");

await git.add(".");
await git.commit(
"AI Task: ${task}"
);

await git.push(
"origin",
"main"
);

console.log(
"Committed and pushed"
);
}

run().catch(console.error);
