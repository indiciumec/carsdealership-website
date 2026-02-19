import { GoogleGenAI } from "@google/genai";
import { MOCK_INVENTORY } from "../constants";

// Initialize the Gemini API client
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const getCarRecommendation = async (userQuery: string, chatHistory: {role: string, text: string}[]) => {
  if (!apiKey) {
    return "Lo siento, el servicio de IA no está configurado (Falta API KEY). Por favor contacta a un agente humano.";
  }

  const inventoryString = JSON.stringify(MOCK_INVENTORY.map(c => ({
    make: c.make,
    model: c.model,
    year: c.year,
    price: c.price,
    category: c.category,
    fuel: c.fuelType
  })));

  const systemInstruction = `
    Eres 'AutoBot', el asistente virtual de ventas experto de AutoElite.
    Tu tono es profesional, cortés y entusiasta.
    Tu objetivo es ayudar al usuario a encontrar el auto perfecto de nuestro inventario.
    
    Aquí está nuestro inventario actual en formato JSON:
    ${inventoryString}

    Reglas:
    1. Si el usuario pregunta por un tipo de auto, recomienda opciones del inventario.
    2. Si el usuario pregunta precios, da los precios exactos del inventario.
    3. Si no tenemos lo que buscan, sugiere la alternativa más cercana.
    4. Mantén las respuestas breves (máximo 3 oraciones) y orientadas a la venta.
    5. Siempre invita al usuario a agendar una prueba de manejo o ver el auto en persona.
    6. Responde en español.
  `;

  try {
    const model = 'gemini-3-flash-preview'; 
    const response = await ai.models.generateContent({
      model: model,
      contents: [
        ...chatHistory.map(msg => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        })),
        { role: 'user', parts: [{ text: userQuery }] }
      ],
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "Lo siento, tuve un problema procesando tu solicitud.";
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return "Hubo un error de conexión con el asistente. Por favor intenta más tarde.";
  }
};
