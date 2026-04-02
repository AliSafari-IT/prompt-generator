import OpenAI from "openai";
import { NextResponse } from "next/server";
import { generateDeterministicPrompt } from "@/lib/deterministic-composer";
import type { FormValues } from "@/lib/schemas";

type GenerateRequest = {
  form: FormValues;
};

export async function POST(request: Request) {
  try {
    const { form } = (await request.json()) as GenerateRequest;
    
    // Always generate deterministic prompt first
    const deterministicResult = generateDeterministicPrompt(form);
    
    const apiKey = process.env.OPENAI_API_KEY;
    const model = process.env.OPENAI_MODEL;

    if (!apiKey || !model) {
      return NextResponse.json({
        ...deterministicResult,
        generatorType: "Built-in"
      });
    }

    try {
      const client = new OpenAI({ apiKey });
      
      // For single prompt mode, enhance with AI
      if (deterministicResult.type === "single") {
        const completion = await client.chat.completions.create({
          model,
          messages: [
            {
              role: "system",
              content: `You are an expert software architect and prompt engineer. 
              
Your task is to refine and enhance the given implementation prompt to make it more comprehensive and actionable.

Guidelines:
- Preserve all existing structure and requirements
- Enhance clarity and specificity
- Add implementation details where helpful
- Maintain the creativity weight tone: ${form.creativityWeight <= 0.3 ? "conservative and practical" : form.creativityWeight <= 0.6 ? "balanced and innovative" : "exploratory and inventive"}
- Keep the output implementation-ready
- Do not add requirements that contradict existing ones
- Focus on making the prompt more actionable for AI coding assistants`
            },
            {
              role: "user", 
              content: deterministicResult.prompts as string
            }
          ],
          temperature: Math.min(form.creativityWeight, 1.0),
          max_tokens: 4000
        });

        return NextResponse.json({
          type: "single",
          prompts: completion.choices[0]?.message?.content || deterministicResult.prompts,
          generatorType: "AI",
          metadata: deterministicResult.metadata
        });
      }

      // For multi-prompt mode, enhance each prompt
      const enhancedPrompts = await Promise.all(
        (deterministicResult.prompts as string[]).map(async (prompt) => {
          const completion = await client.chat.completions.create({
            model,
            messages: [
              {
                role: "system",
                content: `Enhance this implementation prompt while preserving its structure and dependencies. 
Creativity weight: ${form.creativityWeight}. Make it more actionable and detailed.`
              },
              {
                role: "user",
                content: prompt
              }
            ],
            temperature: Math.min(form.creativityWeight, 1.0),
            max_tokens: 3000
          });
          
          return completion.choices[0]?.message?.content || prompt;
        })
      );

      return NextResponse.json({
        type: "multi",
        prompts: enhancedPrompts,
        generatorType: "AI",
        metadata: deterministicResult.metadata
      });

    } catch (aiError) {
      console.error("AI generation failed, falling back to deterministic:", aiError);
      return NextResponse.json(deterministicResult);
    }

  } catch (error) {
    console.error("Prompt generation failed", error);
    return NextResponse.json(
      {
        error: "Unable to generate prompt.",
        type: "single",
        prompts: "Error occurred during prompt generation. Please try again.",
        generatorType: "Built-in"
      },
      { status: 500 }
    );
  }
}
