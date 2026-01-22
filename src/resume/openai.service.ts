import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class OpenAIService {
    private openai: OpenAI;

    constructor() {
     this.openai = new OpenAI({
      apiKey: process.env.OPENAPI_KEY,
     });
    }

    private cleanJson(text: string): string {
    return text
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim();
  }

    async analyzer(role: string, resumeText?: string) {

      const prompt = `Analyze the resume for the role of ${role}.
            Return : 
            {
              "atsScore": number,
              "strengths": string[],
              "weaknesses": string[],
              "improvements": string[]
            }
          Resume: ${resumeText}`;

      const result = await this.openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
        {
          role: 'system',
          content:
            'You are an ATS system and senior HR expert. Return strict JSON only.'
        },
        {
          role: 'user',
          content: prompt
        },
    ],
     temperature: 0.3,
     response_format: { type: 'json_object' },
      });
      const content = result.choices[0].message.content;

        if (!content) {
          throw new Error('OpenAI returned empty content');
        }
         
        const parsed = this.cleanJson(content);
        return JSON.parse(parsed);
    }

  async jobDescAnalyzer( resumeText?: string, jobDescription?: string) {

      const prompt = `
            Compare the resume with the following job description.
            Return ONLY valid JSON with:
          {
            "matchScore": integer 0-100,
            "matchedSkills": string[],
            "missingSkills": string[]
          }

          Resume:
            ${resumeText}

          Job Description:
            ${jobDescription}
          `;

      const result = await this.openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
        {
          role: 'user',
          content: prompt
        },
    ],
     temperature: 0.3,
     response_format: { type: 'json_object' },
      });
      const content = result.choices[0].message.content ?? '';

        if (!content) {
          throw new Error('OpenAI returned empty content');
        }
         
        const parsed = this.cleanJson(content);
        return JSON.parse(parsed);
    }

    async findATSKeywords( resumeText?: string, jobDescription?: string) {

      const prompt = `
            Identify keywords required by ATS for the following role. 
            Compare with this resume. Return JSON with:
          {
            "missingKeywords": string[],
            "matchedKeywords": string[]
          }

            Resume:
              ${resumeText}

            Job Description:
              ${jobDescription}
            `;

      const result = await this.openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
        {
          role: 'user',
          content: prompt
        },
    ],
     temperature: 0.3,
     response_format: { type: 'json_object' },
      });
      const content = result.choices[0].message.content ?? '';

        if (!content) {
          throw new Error('OpenAI returned empty content');
        }
         
        const parsed = this.cleanJson(content);
        return JSON.parse(parsed);
    }
}
