'use server';
/**
 * @fileOverview A Genkit flow for generating tailored interview questions based on a resume and target role.
 *
 * - resumeEnhancedQuestionGeneration - A function that generates interview questions based on the provided resume and target role.
 * - ResumeEnhancedQuestionGenerationInput - The input type for the resumeEnhancedQuestionGeneration function.
 * - ResumeEnhancedQuestionGenerationOutput - The return type for the resumeEnhancedQuestionGeneration function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ResumeEnhancedQuestionGenerationInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      "The candidate's resume, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  targetRole: z.string().describe('The target role for which the interview questions should be tailored.'),
});
export type ResumeEnhancedQuestionGenerationInput = z.infer<typeof ResumeEnhancedQuestionGenerationInputSchema>;

const ResumeEnhancedQuestionGenerationOutputSchema = z.object({
  questions: z.array(z.string()).describe('An array of tailored interview questions based on the resume and target role.'),
});
export type ResumeEnhancedQuestionGenerationOutput = z.infer<typeof ResumeEnhancedQuestionGenerationOutputSchema>;

export async function resumeEnhancedQuestionGeneration(
  input: ResumeEnhancedQuestionGenerationInput
): Promise<ResumeEnhancedQuestionGenerationOutput> {
  return resumeEnhancedQuestionGenerationFlow(input);
}

const resumeEnhancedQuestionGenerationPrompt = ai.definePrompt({
  name: 'resumeEnhancedQuestionGenerationPrompt',
  input: { schema: ResumeEnhancedQuestionGenerationInputSchema },
  output: { schema: ResumeEnhancedQuestionGenerationOutputSchema },
  prompt: `You are an expert interviewer specializing in tailoring questions based on a candidate's resume and a specific job role.
Your goal is to generate 5-7 insightful interview questions that are highly relevant to the provided resume and the target role.
Focus on questions that probe skills, experiences, and achievements mentioned in the resume, as they relate to the demands of the {{targetRole}} role.
Avoid generic questions and instead, craft questions that require the candidate to elaborate on specific projects, challenges, or responsibilities from their resume.

Target Role: {{targetRole}}
Resume: {{media url=resumeDataUri}}

Please provide the questions as a JSON array of strings.`,
});

const resumeEnhancedQuestionGenerationFlow = ai.defineFlow(
  {
    name: 'resumeEnhancedQuestionGenerationFlow',
    inputSchema: ResumeEnhancedQuestionGenerationInputSchema,
    outputSchema: ResumeEnhancedQuestionGenerationOutputSchema,
  },
  async (input) => {
    const { output } = await resumeEnhancedQuestionGenerationPrompt(input);
    return output!;
  }
);
