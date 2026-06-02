require("dotenv").config();

const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

async function main() {
  try {
    const response = await client.chat.completions.create({
      model: "openrouter/free",
      messages: [
        {
          role: "user",
          content: "Write a simple hello world Node.js application",
        },
      ],
    });

    console.log(
      response.choices[0].message.content
    );
  } catch (err) {
    console.error(err);
  }
}

main();
