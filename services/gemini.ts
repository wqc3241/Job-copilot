import { GoogleGenAI } from "@google/genai";
import { JobAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

export const analyzeJobDescription = async (jdText: string): Promise<JobAnalysis | null> => {
  try {
    const prompt = `
      Analyze the following Job Description and extract structured data for a candidate preparation tool.
      
      Job Description:
      ${jdText}

      Return a JSON object with the following structure:
      {
        "roleTitle": "The likely job title",
        "summary": "A 2-sentence high-level summary of the role's core purpose.",
        "pillars": [
          {
            "title": "Title of a key responsibility area (e.g., Strategy, Technical)",
            "icon": "One of: 'Compass', 'ShieldAlert', 'Rocket', 'Users', 'Code', 'BarChart'",
            "summary": "Brief explanation of this pillar",
            "keySkills": ["Skill 1", "Skill 2", "Skill 3"]
          }
        ],
        "fitCheck": ["Question 1", "Question 2", "Question 3", "Question 4"],
        "knowledgeTopics": [
          {
            "id": "unique-id-1",
            "title": "Topic Title (e.g., B2B Payments, Cloud Arch)",
            "description": "Why this is important for this role",
            "query": "A specific prompt to ask an AI to explain this concept in depth"
          }
        ]
      }

      Ensure "pillars" has exactly 4 items.
      Ensure "fitCheck" has 4 Yes/No self-reflection questions.
      Ensure "knowledgeTopics" has 4-6 distinct domain knowledge areas found in the JD.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: { responseMimeType: 'application/json' }
    });

    const text = response.text;
    if (!text) throw new Error("No analysis generated");
    return JSON.parse(text) as JobAnalysis;

  } catch (error) {
    console.error("Error analyzing JD:", error);
    return null;
  }
};

export const getExplanation = async (query: string, jdText: string): Promise<string> => {
  try {
    const prompt = `
      You are an expert career mentor.
      Context: The user is applying for a specific role.
      Job Description: ${jdText}

      Task: ${query}

      Provide a structured, easy-to-understand response. Use bold headings for clarity.
      Focus on practical application for an interview setting for THIS specific role.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    return response.text || "No explanation generated.";
  } catch (error) {
    console.error("Error generating explanation:", error);
    return "Sorry, I encountered an error while fetching the explanation.";
  }
};

export const generateInterviewQuestion = async (history: string, jdText: string): Promise<string> => {
  try {
    const prompt = `
      You are the Hiring Manager for the role described below.
      
      Job Description: ${jdText}

      Conversation History:
      ${history}

      Task: Ask the candidate ONE challenging but fair interview question based on the JD.
      The question should be either Behavioral, Strategic, or Technical related to the domain in the JD.
      Do not repeat questions. If this is the first message, start with a brief greeting and the first question.
      Keep it professional and direct.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    return response.text || "Let's start the interview. Tell me about yourself.";
  } catch (error) {
    console.error("Error generating question:", error);
    return "I'm having trouble thinking of a question. Let's move on.";
  }
};

export const evaluateAnswer = async (question: string, answer: string, jdText: string): Promise<string> => {
  try {
    const prompt = `
      You are an expert Interview Coach.
      
      Job Description Context: ${jdText}
      Question asked: "${question}"
      Candidate's Answer: "${answer}"

      Task: Provide brief, constructive feedback.
      1. Rate the answer (Weak/Good/Strong).
      2. Highlight one strength.
      3. Highlight one area for improvement (specifically relating to the JD requirements).
      
      Keep the feedback concise (under 150 words).
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    return response.text || "Feedback unavailable.";
  } catch (error) {
    console.error("Error generating feedback:", error);
    return "Could not generate feedback.";
  }
};

export const generateCaseStudy = async (jdText: string): Promise<{ title: string; scenario: string; task: string }> => {
    try {
      const prompt = `
        Generate a short, realistic Case Study scenario based on this Job Description:
        ${jdText}

        It should involve a strategic decision or problem relevant to this specific role.
        
        Return ONLY raw JSON in this format:
        {
          "title": "Case Title",
          "scenario": "The detailed business scenario...",
          "task": "The specific questions the candidate needs to answer..."
        }
      `;
  
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });
  
      const text = response.text;
      if(!text) throw new Error("No text");
      return JSON.parse(text);

    } catch (error) {
      console.error("Error generating case study:", error);
      return {
        title: "Error",
        scenario: "Could not generate case study.",
        task: "Please try again."
      };
    }
  };
