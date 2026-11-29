import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

type LlmProvider = 'openai' | 'openrouter';

export function createLlmClient(): OpenAI {
  const { provider } = resolveLlm();
  if (provider === 'openrouter') {
    return new OpenAI({
      baseURL: 'https://openrouter.ai/api/v1',
      apiKey: process.env.OPENROUTER_API_KEY || 'missing',
      defaultHeaders: {
        'HTTP-Referer': process.env.OPENROUTER_SITE_URL || 'http://localhost:3001',
        'X-Title': 'DynamicQuizChallenge',
      },
    });
  }

  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'missing',
  });
}

function resolveLlm(): { provider: LlmProvider; model: string } {
  const provider: LlmProvider =
    process.env.LLM_PROVIDER === 'openrouter' ? 'openrouter' : 'openai';

  return {
    provider,
    model:
      process.env.LLM_MODEL ||
      (provider === 'openrouter' ? 'openai/gpt-4o-mini' : 'gpt-3.5-turbo'),
  };
}

@Injectable()
export class OpenAIService {
  private readonly openai: OpenAI;
  private readonly model: string;
  private readonly provider: LlmProvider;

  constructor() {
    const llm = resolveLlm();
    this.provider = llm.provider;
    this.model = llm.model;
    this.openai = createLlmClient();
  }

  private assertApiKey() {
    const key =
      this.provider === 'openrouter'
        ? process.env.OPENROUTER_API_KEY
        : process.env.OPENAI_API_KEY;
    if (!key) {
      throw new Error(
        this.provider === 'openrouter'
          ? 'OPENROUTER_API_KEY is not set.'
          : 'OPENAI_API_KEY is not set.',
      );
    }
  }

  async generateQuestions(
    theme: string,
    level: string,
    numberOfQuestions: number,
  ): Promise<any[]> {
    this.assertApiKey();
    try {
      const questionsArray = [];

      while (questionsArray.length < numberOfQuestions) {
        const isMixedTheme = theme === 'mixed';
        const prompt = isMixedTheme
          ? `Generate a multiple-choice question in French for any theme at ${level} level. Include the theme of the question, one correct answer, and three incorrect answers. Format the question as follows:
- Theme: [The specific theme here]
- Question: [The question here]
- Correct answer: [The correct answer here]
- Incorrect answers: [Three incorrect answers here]`
          : `Generate a multiple-choice question about ${theme} at ${level} level in French. Include one correct answer and three incorrect answers. Format the question as follows:
- Question: [The question here]
- Correct answer: [The correct answer here]
- Incorrect answers: [Three incorrect answers here]`;

        const response = await this.openai.chat.completions.create({
          model: this.model,
          messages: [
            {
              role: 'system',
              content: prompt,
            },
          ],
        });

        const responseText = response.choices[0].message.content;
        const themeMatch = isMixedTheme
          ? responseText.match(/Theme: (.+)/)
          : null;
        const themeSpecific = themeMatch ? themeMatch[1] : theme;
        const questionMatch = responseText.match(/Question: (.+)/);
        const correctAnswerMatch = responseText.match(/Correct answer: (.+)/);
        const incorrectAnswersMatch = responseText.match(
          /Incorrect answers: (.+), (.+), (.+)/,
        );

        if (!questionMatch || !correctAnswerMatch || !incorrectAnswersMatch)
          continue;

        const question = questionMatch[1];
        const correctAnswer = correctAnswerMatch[1];
        const incorrectAnswers = incorrectAnswersMatch.slice(1, 4);

        const questionObj = {
          theme: themeSpecific,
          question,
          correct_answer: correctAnswer,
          incorrect_answers: incorrectAnswers,
        };

        if (questionsArray.some((q) => q.question === questionObj.question))
          continue;

        questionsArray.push(questionObj);
      }
      return questionsArray;
    } catch (error) {
      throw new Error(`Error generating questions: ${error}`);
    }
  }

  async generateHint(question: string): Promise<string> {
    this.assertApiKey();
    try {
      const response = await this.openai.chat.completions.create({
        model: this.model,
        messages: [
          {
            role: 'system',
            content: `Generate in French a hint for the following question: "${question}"`,
          },
        ],
      });

      const hint = response.choices[0].message.content;
      return hint;
    } catch (error) {
      throw new Error(`Error generating hint: ${error}`);
    }
  }
}
