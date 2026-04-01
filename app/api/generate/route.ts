import OpenAI from "openai";
import { NextResponse } from "next/server";
import { buildPrompt } from "@/lib/prompt-builder";
import type { PromptFormState } from "@/lib/types";

type GenerateRequest = {
  form: PromptFormState;
};

export async function POST(request: Request) {
  try {
    const { form } = (await request.json()) as GenerateRequest;
    const basePrompt = buildPrompt(form);
    const apiKey = process.env.OPENAI_API_KEY;
    const model = process.env.OPENAI_MODEL;

    if (!apiKey || !model) {
      return NextResponse.json({
        prompt: basePrompt,
        mode: "template"
      });
    }

    const client = new OpenAI({ apiKey });
    const completion = await client.responses.create({
      model,
      input: [
        {
          role: "system",
          content: [
            {
              type: "input_text",
              text: "You refine software-product prompts. Preserve structure, increase clarity, and keep the output implementation-ready."
            }
          ]
        },
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: basePrompt
            }
          ]
        }
      ]
    });

    return NextResponse.json({
      prompt: completion.output_text || basePrompt,
      mode: "ai"
    });
  } catch (error) {
    console.error("Prompt generation failed", error);
    return NextResponse.json(
      {
        error: "Unable to generate prompt."
      },
      { status: 500 }
    );
  }
}
