import { GoogleGenAI } from "@google/genai";

async function generateIndiaImage() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: 'A breathtaking cinematic photograph of the Taj Mahal in India at sunrise, golden hour light, vibrant colors, reflection in the water, professional travel photography.',
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9",
      },
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      const base64EncodeString = part.inlineData.data;
      const imageUrl = `data:image/png;base64,${base64EncodeString}`;
      console.log("IMAGE_URL_START");
      console.log(imageUrl);
      console.log("IMAGE_URL_END");
    }
  }
}

generateIndiaImage();
