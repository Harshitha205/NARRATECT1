const { GoogleGenerativeAI } = require('@google/generative-ai');

class GeminiService {
  constructor() {
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    this.model = this.genAI.getGenerativeModel({ model: "gemini-pro" });
  }

  async translateText(text, targetLanguage, sourceLanguage = 'auto') {
    try {
      const prompt = `Translate the following text to ${targetLanguage}. 
      If the source language is not specified, detect it automatically.
      Preserve the cultural context and meaning. Return only the translated text.
      
      Text: ${text}
      Source Language: ${sourceLanguage}
      Target Language: ${targetLanguage}`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text().trim();
    } catch (error) {
      console.error('Translation error:', error);
      throw new Error(`Translation failed: ${error.message}`);
    }
  }

  async summarizeText(text, maxLength = 200) {
    try {
      const prompt = `Summarize the following text in ${maxLength} characters or less. 
      Focus on the main cultural elements, moral lessons, and key events. 
      Return only the summary.
      
      Text: ${text}`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text().trim();
    } catch (error) {
      console.error('Summarization error:', error);
      throw new Error(`Summarization failed: ${error.message}`);
    }
  }

  async generateStory(prompt, language = 'English', genre = 'folktale', ageGroup = '5-8') {
    try {
      const storyPrompt = `Create a ${genre} story in ${language} suitable for ${ageGroup} year olds. 
      The story should be culturally rich, educational, and engaging. 
      Include cultural elements, moral lessons, and be approximately 300-500 words.
      
      User's idea: ${prompt}
      
      Return the story in this format:
      Title: [Story Title]
      
      [Story content with paragraphs separated by double line breaks]`;

      const result = await this.model.generateContent(storyPrompt);
      const response = await result.response;
      return response.text().trim();
    } catch (error) {
      console.error('Story generation error:', error);
      throw new Error(`Story generation failed: ${error.message}`);
    }
  }

  async enhanceTranscription(transcription, language) {
    try {
      const prompt = `Enhance and correct this ${language} transcription. 
      Fix any spelling errors, add proper punctuation, and improve readability. 
      Preserve the original meaning and cultural context.
      
      Transcription: ${transcription}
      
      Return only the enhanced text.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text().trim();
    } catch (error) {
      console.error('Transcription enhancement error:', error);
      throw new Error(`Transcription enhancement failed: ${error.message}`);
    }
  }

  async generateCulturalContext(text, language, region) {
    try {
      const prompt = `Analyze this ${language} story from ${region} and provide cultural context notes. 
      Explain any cultural references, traditions, or historical elements that might not be obvious to international audiences.
      Keep it concise (100-150 words).
      
      Story: ${text}
      
      Return only the cultural context notes.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text().trim();
    } catch (error) {
      console.error('Cultural context generation error:', error);
      throw new Error(`Cultural context generation failed: ${error.message}`);
    }
  }
}

module.exports = new GeminiService();
