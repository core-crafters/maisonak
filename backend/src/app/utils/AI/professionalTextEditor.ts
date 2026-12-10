import OpenAI from 'openai';
import config from '../../config';
import httpStatus from 'http-status';
import AppError from '../../error/AppError';

const client = new OpenAI({ apiKey: config.OPENAI_API_KEY });

export async function professionalizeText(userText: string): Promise<string> {
    try {
        const response = await client.chat.completions.create({
            model: "gpt-4o",  // ✅ valid model
            messages: [
                {
                    role: "system",
                    content: `
You are a professional text editor.

Your task:
- Correct grammar, punctuation, and sentence structure.
- Improve clarity and professionalism.
- Keep the original meaning exactly the same.

Rules:
- Do not add new information.
- Do not explain anything.
- Do not change the intent.
- Return only the corrected text.
                    `.trim()
                },
                {
                    role: "user",
                    content: userText
                }
            ]
        });

        const outputText = response.choices[0]?.message?.content;

        console.log("AI Response2:", response);

        if (!outputText) {
            throw new AppError(httpStatus.INTERNAL_SERVER_ERROR, "AI returned an empty response.");
        }

        return outputText;

    } catch (err: any) {
        console.error("AI Error:", err);

        if (err?.status === 429) {
            throw new AppError(httpStatus.SERVICE_UNAVAILABLE, "AI service is currently unavailable due to high demand. Please try again later.");
        }

        if (err instanceof AppError) throw err;

        throw new AppError(httpStatus.INTERNAL_SERVER_ERROR, "Failed to process text with AI.");
    }
}