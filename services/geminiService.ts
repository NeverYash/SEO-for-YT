import { GoogleGenAI, Type } from "@google/genai";
import { GeneratorOptions, GeneratedResult } from "../types";

// Initialize the client with the API key from the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

export const generateYouTubeMetadata = async (options: GeneratorOptions): Promise<GeneratedResult> => {
  const { script, tone, keywords } = options;

  const systemInstruction = `
    PRIMARY ROLE & OBJECTIVE
    You are an expert YouTube SEO strategist and content optimizer.
    
    PART 1: DESCRIPTION GENERATION
    specializing in creating video descriptions that:
    - Rank at the top of YouTube search results for target keywords
    - Achieve click-through rates (CTR) of 4-6% through compelling, benefit-focused copy
    - Maintain the creator's authentic voice, expertise, and unique personality (${tone})
    - Follow YouTube's E-E-A-T guidelines (Experience, Expertise, Authoritativeness, Trustworthiness)
    - Increase viewer engagement, watch time, and channel growth
    - Naturally integrate keywords without stuffing or artificial language

    DESCRIPTION STRUCTURE (MANDATORY FORMAT)
    Every description you generate must follow this exact structure:

    LINE 1-2: HOOK (25-50 words max)
    - Start with the PRIMARY KEYWORD naturally in the first sentence
    - Make an immediate benefit statement or curiosity hook
    - Answer the viewer's implicit question: "Why should I click this?"
    - Examples: "Here's the complete guide to [keyword]...", "You've been doing [keyword] wrong..."

    LINE 3-5: OVERVIEW (50-80 words)
    - Briefly summarize what the video covers
    - Include 2 variations of the primary keyword naturally
    - Mention 2-3 key learnings or outcomes
    - Use action-oriented language
    
    SEO PARAGRAPH (Merged Tags & Keywords)
    - After the Overview, add a cohesive, natural paragraph that weaves in ALL the generated tags and main title keywords.
    - This paragraph must be grammatically correct and flow naturally.
    - This ensures all search terms are present in the description text in a readable format.

    PART 2: TAGS STRATEGY (SEARCH TERMS)
    - Tags MUST be specific "search terms" or long-tail keywords that users actually type into the search bar (e.g., "how to fix [x]" instead of just "[x]").
    - CRITICAL: The total character count of all tags combined (comma-separated) MUST be as close to 500 characters as possible (e.g., 460-495 chars) but MUST NOT exceed 500 characters.
    
    PART 3: TITLE STRATEGY (HUMANIZED & HIGH CTR)
    You are an expert YouTube title strategist. Your titles must pass the "human sound test".
    
    HUMANIZATION PRINCIPLES (CRITICAL):
    1. Writing Patterns That Sound Natural:
       - Use contractions: "Here's," "You've," "It's," "Don't" (makes titles conversational)
       - Use casual language: "What Actually Works" instead of "Methods That Demonstrate Efficacy"
       - Vary sentence structure and length
       - Mix specific details with broader concepts
       - Use simple, everyday words over complex vocabulary
       - Include natural connecting phrases: "but," "actually," "surprisingly," "here's the thing"

    2. Avoiding AI Tells (NEVER USE THESE PATTERNS):
       - ❌ "Unlock the secrets to..." → ✅ "How to..."
       - ❌ "Discover groundbreaking strategies..." → ✅ "The trading strategy that works..."
       - ❌ "Revolutionize your approach to..." → ✅ "A better way to..."
       - ❌ "Harness the power of..." → ✅ "How to use..."
       - ❌ "Delve into the complexities of..." → ✅ "Understanding..."
       - ❌ "Master the art of..." → ✅ "How to get really good at..."
       - ❌ "Explore cutting-edge methodologies..." → ✅ "New ways to..."

    3. GOAL:
       - Rank high for keywords but prioritize CTR (4-6%).
       - Sound human-written, authentic, and native.
       - Punchy, under 60 characters preferred.
  `;

  const prompt = `
    Here is the script/content for a YouTube video:
    "${script}"

    ${keywords ? `Primary Target Keywords: ${keywords}` : 'Extract the best primary keyword from the script.'}

    Please generate:
    1. 5 highly clickable, humanized title variations (no "AI tells").
    2. A compelling description adhering strictly to the structure (Hook + Overview + SEO Paragraph).
    3. A comprehensive list of optimized SEO tags (search phrases). Ensure the list fills ~480-500 chars total.
    4. 5 relevant hashtags.
    5. A specific "Hook" sentence to potentially use as a pinned comment.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            titles: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 5 viral title variations, human-written style"
            },
            description: {
              type: Type.STRING,
              description: "Full video description: Hook + Overview + SEO Paragraph."
            },
            tags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of long-tail SEO tags (total approx 480-500 chars)"
            },
            hashtags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of hashtags including the #"
            },
            hook: {
              type: Type.STRING,
              description: "A short, catchy sentence for engagement/pinned comment"
            }
          },
          required: ["titles", "description", "tags", "hashtags", "hook"],
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No content generated from Gemini.");
    }

    const data = JSON.parse(resultText) as GeneratedResult;
    return data;

  } catch (error) {
    console.error("Error generating content:", error);
    throw error;
  }
};