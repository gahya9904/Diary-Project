const { OpenAI } = require('openai');
const analysisPrompt = require('../prompts/analysisPrompt');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Analyzes the diary content using OpenAI API.
 * @param {string} content - The diary text.
 * @returns {Promise<Object>} - Analysis results in JSON format.
 */
async function analyzeDiary(content) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // Using the efficient model as per guidelines
      messages: [
        {
          role: "system",
          content: analysisPrompt.systemPrompt
        },
        {
          role: "user",
          content: content
        }
      ],
      response_format: { type: "json_object" }
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error('AI 분석 중 오류가 발생했습니다.');
  }
}

module.exports = {
  analyzeDiary
};
