
import { GoogleGenAI, Modality } from "@google/genai";
import type { ImageData, ChatMessage } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // Here we'll rely on the environment providing the key.
  console.error("API_KEY is not set in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export async function generateResponse(
  prompt: string,
  image?: ImageData
): Promise<{ text: string; modelImage?: string }> {
  try {
    const model = 'gemini-2.5-flash-image';
    const parts: any[] = [{ text: prompt }];

    if (image) {
      parts.unshift({
        inlineData: {
          mimeType: image.mimeType,
          data: image.data,
        },
      });
    }

    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: parts },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    // FIX: Corrected variable declaration from `letresponseText` to `let responseText`.
    let responseText = '';
    let responseImageUrl: string | undefined = undefined;
    
    // The response object now has a simple .text property for text content
    responseText = response.text;

    // And we can still loop through parts for other modalities like images
    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
      if (part.inlineData) {
        responseImageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }

    return { text: responseText, modelImage: responseImageUrl };

  } catch (error) {
    console.error("Error generating content:", error);
    let errorMessage = "Xin lỗi, đã có lỗi xảy ra. Vui lòng thử lại.";
    if (error instanceof Error) {
        errorMessage = `Lỗi: ${error.message}`;
    }
    return { text: errorMessage };
  }
}