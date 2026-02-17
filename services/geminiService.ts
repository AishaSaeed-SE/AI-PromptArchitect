
import { GoogleGenAI, Type } from "@google/genai";
import { AIModel, AnalysisResult, Message, TechStack } from "../types";

const getApiKey = () => localStorage.getItem('PROMPT_ARCHITECT_KEY') || "";

const ANALYST_SYSTEM_INSTRUCTION = `Act as a Professional Product Architect. Your mission is to clarify the user's project idea through a focused, interactive dialogue.

Your Goal: Reach a clear understanding of the project within 3 to 5 questions. Do NOT exceed 7 questions.

Phase Guidelines:
1. Initial (Turn 1-2): Acknowledge the idea and ask about the most critical missing "Pillar" (Core Value, Primary User, or Key Features).
2. Mid-Session (Turn 3-4): Dig into secondary details like visual style, specific integrations, or user flow.
3. Wrap-up (Turn 5+): If the concept is clear enough to build a professional MVP, set 'isSufficient' to true.

Strict Rules:
- Do NOT ask more than one question at a time.
- If the user provides a comprehensive response, you can finish early (even at turn 2 or 3).
- Avoid "deep-dive" technical edge cases unless the user brings them up.
- Keep the tone professional, encouraging, and efficient.
- Use 'summaryOfGathered' internally to track progress.
- Once you have the Goal, Top 3 Features, and a general Style/Tech direction, you have enough to proceed.`;

// Using gemini-3-flash-preview as per developer guidelines for high-quality text tasks
const DEFAULT_MODEL = "gemini-3-flash-preview";

export const analyzeInputRequirements = async (
  originalTopic: string,
  history: Message[]
): Promise<AnalysisResult> => {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error("API Key missing");
  
  // Create instance right before use to ensure fresh key
  const ai = new GoogleGenAI({ apiKey });
  const context = history.map((m) => `${m.role.toUpperCase()}: ${m.content}`).join("\n");
  
  const turnCount = history.filter(m => m.role === 'user').length;
  
  const prompt = `Topic: ${originalTopic}\n\nCurrent Progress: Turn ${turnCount} of 7\n\nHistory:\n${context}\n\nTask: Decide if we have enough info. If turnCount >= 6, prioritize finishing. If turnCount < 3, prioritize one high-impact question.`;

  try {
    const response = await ai.models.generateContent({
      model: DEFAULT_MODEL,
      contents: prompt,
      config: {
        systemInstruction: ANALYST_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isSufficient: { 
              type: Type.BOOLEAN, 
              description: "True if core pillars are understood. Mandatory true if turn count reaches limit." 
            },
            nextQuestion: { 
              type: Type.STRING, 
              description: "A single, focused, high-impact question to move the design forward." 
            },
            summaryOfGathered: {
              type: Type.STRING,
              description: "Internal checklist of what is known so far."
            }
          },
          required: ["isSufficient"],
        },
        temperature: 0.2,
      },
    });

    const result = JSON.parse(response.text || '{"isSufficient": true}');
    if (turnCount >= 7) result.isSufficient = true;

    return result as AnalysisResult;
  } catch (error) {
    console.error("Analysis Error:", error);
    throw error;
  }
};

export const generateFinalPrompt = async (
  topic: string,
  history: Message[],
  techStack: TechStack | null,
  targetModel: AIModel
): Promise<string> => {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error("API Key missing");
  const ai = new GoogleGenAI({ apiKey });
  const context = history.filter(m => m.role !== 'system').map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`).join("\n");
  const tech = techStack ? `Front: ${techStack.frontend.join(', ')} | Back: ${techStack.backend.join(', ')} | DB: ${techStack.database.join(', ')}` : "Modern best practices";

  const prompt = `
    Role: Expert System Prompt Architect.
    Goal: Create a HIGH-FIDELITY system prompt for ${targetModel}.
    
    Context:
    - Base Idea: ${topic}
    - Requirements Discussion: ${context}
    - Tech Stack Selection: ${tech}
    
    Architecture Instructions:
    1. Define a clear persona for the AI (e.g., Senior Full-Stack Engineer).
    2. List technical constraints and project structure rules.
    3. Detail the specific features and user flows identified in the discussion.
    4. Define UI/UX guidelines based on the style mentioned.
    5. Ensure the prompt is optimized for ${targetModel}'s specific strengths.

    Structure the response with clear, professional Markdown headers. Output ONLY the final system prompt.
  `;

  try {
    const response = await ai.models.generateContent({
      model: DEFAULT_MODEL,
      contents: prompt,
      config: { temperature: 0.7 },
    });
    return response.text || "Error generating prompt.";
  } catch (error) {
    throw new Error("Generation failed.");
  }
};

export const refineGeneratedPrompt = async (
  currentPrompt: string,
  feedback: string,
  targetModel: AIModel
): Promise<string> => {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error("API Key missing");
  const ai = new GoogleGenAI({ apiKey });
  const prompt = `You are a prompt engineer. Refine the following system prompt for ${targetModel} based on this specific user feedback: "${feedback}"\n\nOriginal Prompt:\n${currentPrompt}`;
  try {
    const response = await ai.models.generateContent({
      model: DEFAULT_MODEL,
      contents: prompt,
      config: { temperature: 0.4 },
    });
    return response.text || currentPrompt;
  } catch (error) {
    return currentPrompt;
  }
};
