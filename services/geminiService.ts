
import { GoogleGenAI, Modality, Part } from '@google/genai';
import { ImageFile } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToGenerativePart = async (file: File): Promise<Part> => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
        if (typeof reader.result === 'string') {
            resolve(reader.result.split(',')[1]);
        }
    };
    reader.readAsDataURL(file);
  });
  return {
    inlineData: {
      data: await base64EncodedDataPromise,
      mimeType: file.type,
    },
  };
};

export const generateImageFromApi = async (files: ImageFile[], prompt: string) => {
  const model = 'gemini-2.5-flash-image-preview';

  if (!files || files.length === 0) {
    throw new Error('No files provided for image generation.');
  }

  try {
    const imageParts: Part[] = await Promise.all(
        files.map(imgFile => fileToGenerativePart(imgFile.file))
    );

    const textPart: Part = { text: prompt };
    
    const contents: { parts: Part[] } = { parts: [...imageParts, textPart] };

    const response = await ai.models.generateContent({
      model: model,
      contents: contents,
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    const generatedImages: { url: string; alt: string }[] = [];
    let generatedText = '';

    if (response.candidates && response.candidates.length > 0) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          const imageUrl = `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
          generatedImages.push({ url: imageUrl, alt: 'Generated image' });
        } else if (part.text) {
          generatedText += part.text;
        }
      }
    }
    
    if (generatedImages.length === 0) {
        throw new Error("API did not return an image. It might have refused the request. Response text: " + (generatedText || "No text response."));
    }

    return {
      images: generatedImages,
      text: generatedText,
    };
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error('Failed to generate image. Please check your prompt and uploaded files.');
  }
};
