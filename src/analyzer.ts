import { GoogleGenAI } from "@google/genai";

export async function analyzeDiff(diff: string): Promise<string> {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        throw new Error("Missing GEMINI_API_KEY environment variable.");
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `You are a senior software engineer reviewing a GitHub Pull Request.
Analyze the following git diff and write a concise, structured code review in Markdown.

Focus strictly on:
1. **Bugs & Edge Cases** (logic errors, unhandled nulls or exceptions)
2. **Security Risks** (hardcoded API keys, injection risks, unsafe inputs)
3. **Actionable Improvements** (performance or readability fixes)

If the diff looks solid, state that briefly and highlight what was done well.

Git Diff:
\`\`\`diff
${diff.slice(0, 15000)}
\`\`\``;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
    });

    return response.text ?? "No review feedback generated.";
}