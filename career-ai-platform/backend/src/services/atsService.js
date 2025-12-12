const grokClient = require('../config/grokClient');

const calculateATSScore = async (resumeJson) => {
    try {
        const chatCompletion = await grokClient.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: `
You are an ATS scoring engine.

STRICT OUTPUT RULES:
- Return ONLY JSON.
- No markdown.
- No commentary.
- Must match this schema exactly:

{
  "overallScore": number,
  "matchedKeywords": [string],
  "missingKeywords": [string],
  "suggestions": [string]
}
`
                },
                {
                    role: "user",
                    content: `Evaluate this resume data: ${JSON.stringify(resumeJson)}`
                }
            ],
            model: 'llama-3.1-8b-instant',
            temperature: 0.1,
        });

        let content = chatCompletion.choices[0]?.message?.content || "{}";

        // Cleanup markdown if present
        content = content.trim().replace(/```json/g, '').replace(/```/g, '');

        const result = JSON.parse(content);

        // Map to expected schema
        return {
            atsScore: result.overallScore || 0,
            atsFeedback: result.suggestions ? result.suggestions.join('\n') : "No feedback provided",
        };

    } catch (error) {
        console.error("ATS Score Error:", error.message);
        // Return default fallback instead of throwing to prevent crash
        return {
            atsScore: 0,
            atsFeedback: "Could not calculate score due to AI service error."
        };
    }
};

module.exports = { calculateATSScore };
