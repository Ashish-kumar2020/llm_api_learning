
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "http://localhost:11434/v1",
  apiKey: "ollama",
});

async function main() {
  const response = await client.chat.completions.create({
    model: "qwen3:1.7b",
    messages: [
      {
        role: "system",
        content:
          "You are a senior frontend developer. Explain concepts in simple language and use TypeScript examples.",
      },
      {
        role: "system",
        content: "Act as a React interview mentor"
      },
      {
        role: "user",
        content: "Explain React useEffect.",
      },
    ],
  });

  const message = response.choices[0]?.message.content;

  if (!message) {
    throw new Error("Model returned an empty response");
  }

  console.log(message);
}

main().catch(console.error);
