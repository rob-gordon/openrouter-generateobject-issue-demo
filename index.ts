import { openrouter } from "@openrouter/ai-sdk-provider";
import { generateObject } from "ai";
import { z } from "zod";

const PersonSchema = z.object({
  name: z.string().describe("The name of the person"),
  age: z.number().describe("The age of the person"),
  occupation: z.string().describe("The occupation of the person"),
});

async function testGenerateObject() {
  try {
    console.log(
      "Testing OpenRouter AI SDK generateObject with Claude Sonnet..."
    );

    const result = await generateObject({
      model: openrouter("anthropic/claude-3.5-sonnet"),
      schema: PersonSchema,
      prompt:
        "Generate information about a fictional software engineer named Alex.",
    });

    console.log("Success! Generated object:", result.object);
  } catch (error) {
    console.error("Error occurred:", error);
  }
}

testGenerateObject();
