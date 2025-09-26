
import { GoogleGenAI, Modality } from "@google/genai";
import type { ImageFile } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToGenerativePart = (base64Data: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64Data.split(',')[1],
      mimeType,
    },
  };
};

export const generateHuggingImage = async (
  currentImage: ImageFile,
  pastImage: ImageFile,
  hugStyle: string,
  background: string
): Promise<string> => {
  const prompt = `Create a new, single, cohesive, and photorealistic image. In this image, the adult from the first photo is giving a ${hugStyle} hug to the child from the second photo. The scene is set ${background}. Both individuals must look realistic, with features clearly derived from the input photos. Blend them naturally into the scene with consistent lighting and shadows. The mood should be nostalgic and heartwarming. The final image must not be a collage, but a seamless, believable moment.`;

  const currentImagePart = fileToGenerativePart(currentImage.data, currentImage.type);
  const pastImagePart = fileToGenerativePart(pastImage.data, pastImage.type);
  const textPart = { text: prompt };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [currentImagePart, pastImagePart, textPart],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    let imageData = '';
    if (response.candidates && response.candidates.length > 0) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData && part.inlineData.mimeType.startsWith('image/')) {
                imageData = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                break;
            }
        }
    }

    if (!imageData) {
      const textResponse = response.text ? ` The AI said: "${response.text}"` : '';
      throw new Error(`AI did not return an image.${textResponse} Please try different images or options.`);
    }

    return imageData;
  } catch (error) {
    console.error("Error generating image with Gemini:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate image: ${error.message}`);
    }
    throw new Error("An unknown error occurred during image generation.");
  }
};
