require("dotenv").config();
const fs = require("fs");

const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

const task = process.argv.slice(2).join(" ");

async function run() {
  const response =
    await client.chat.completions.create({
      model: "openrouter/free",
      messages: [
        {
          role: "system",
          content:
            "You are an expert software engineer. Return only code.",
        },
        {
          role: "user",
          content: task,
        },
      ],
    });

  const code =
    response.choices[0].message.content;

  fs.writeFileSync("generated.js", code);

  console.log("Saved to generated.js");
}

run();
