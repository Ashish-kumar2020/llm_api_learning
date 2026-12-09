
import OpenAI from "openai";
import { z } from "zod";

const client = new OpenAI({
  baseURL: "http://localhost:11434/v1",
  apiKey: "ollama",
});

const ResumeAnalysisSchema = z.object({
  experience: z.number(),
  skills: z.array(z.string()),
  suitable: z.boolean(),
  name: z.string(),
  missingSkills : z.array(z.string()),
});

type ResumeAnalysis = z.infer<typeof ResumeAnalysisSchema>;

async function main() {
  const response = await client.chat.completions.create({
    model: "qwen3:1.7b",
    messages: [
      {
        role: "system",
        content:
          "You are a resume analyzer. Return only valid JSON matching the requested structure.",
      },
      {
        role: "user",
        content: `
          Analyze this candidate:
          4 years of frontend experience.
          Skills: React, TypeScript, JavaScript and Node.js.
          Name: "Badmash londa".
          missingSkills : Next.js, python,LLM
          Is this candidate suitable for a frontend developer role?
        `,
      },
    ],
    response_format: {
      type: "json_schema",
      json_schema: {
        name: "resume_analysis",
        strict: true,
        schema: {
          type: "object",
          properties: {
            experience: { type: "number" },
            skills: {
              type: "array",
              items: { type: "string" },
            },
            suitable: { type: "boolean" },
            name: {type: "string"},
            missingSkills: {
                type: "array",
                items: {type: "string"}
            }
          },
          required: ["experience", "skills", "suitable","name","missingSkills"],
          additionalProperties: false,
        },
      },
    },
  });

  const content = response.choices[0]?.message.content;

  if (!content) {
    throw new Error("Empty model response");
  }

  const parsed: unknown = JSON.parse(content);

  const result: ResumeAnalysis =
    ResumeAnalysisSchema.parse(parsed);

  console.log(result);
}

main().catch(console.error);
