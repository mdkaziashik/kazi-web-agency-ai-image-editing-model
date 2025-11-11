
import { GoogleGenAI, Modality } from "@google/genai";

// Assume process.env.API_KEY is available in the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const editImage = async (
    base64ImageData: string,
    mimeType: string,
    prompt: string
): Promise<string | null> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [
                    {
                        inlineData: {
                            data: base64ImageData,
                            mimeType: mimeType,
                        },
                    },
                    {
                        text: prompt,
                    },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        // The response might not contain any candidates.
        if (!response.candidates || response.candidates.length === 0) {
            throw new Error("API returned no candidates.");
        }
        
        const candidate = response.candidates[0];

        // The candidate might not have content.
        if (!candidate.content || !candidate.content.parts) {
            throw new Error("API response candidate has no content parts.");
        }

        for (const part of candidate.content.parts) {
            if (part.inlineData) {
                return part.inlineData.data;
            }
        }

        return null;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate image. Please check your prompt or try again later.");
    }
};
