import { llama } from "../providers/llama3-provider.js";

export async function agent(code: string, instruction: string)
{
    const prompt = `
        You are a senior software developer.

        Your job is to analyze code and return structured data.

        IMPORTANT RULES:
        - Return ONLY valid JSON.
        - Do not use markdown.
        - Do not add explanations.
        - Do not add text before or after the JSON.
        - Do not wrap the JSON in code blocks.

        Analyze this code:

        ${code}

        Task:
        ${instruction}

        Your response MUST follow this JSON schema:

        {
        "summary": "short explanation of the analysis",
        "issues": [
            {
            "type": "bug | improvement | style",
            "message": "description of the issue",
            "line": "optional line number"
            }
        ],
        "suggestions": [
            {
            "text": "suggested improvement",
            "location": "where this applies"
            }
        ]
        }
    `;

    return await llama(prompt);
}