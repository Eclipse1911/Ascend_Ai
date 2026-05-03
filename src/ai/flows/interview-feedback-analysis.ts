'use server';
/**
 * @fileOverview A Genkit flow for generating comprehensive feedback on a mock interview.
 *
 * - interviewFeedbackAnalysis - A function that handles the interview feedback analysis process.
 * - InterviewFeedbackAnalysisInput - The input type for the interviewFeedbackAnalysis function.
 * - InterviewFeedbackAnalysisOutput - The return type for the interviewFeedbackAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InterviewFeedbackAnalysisInputSchema = z.object({
  interviewTranscript: z.string().describe('The full transcript of the mock interview.'),
  jobRole: z.string().describe('The job role the candidate is interviewing for.'),
  interviewType: z.string().describe('The type of interview (e.g., technical, behavioral, system design).'),
});
export type InterviewFeedbackAnalysisInput = z.infer<typeof InterviewFeedbackAnalysisInputSchema>;

const InterviewFeedbackAnalysisOutputSchema = z.object({
  score: z.number().min(0).max(100).describe('An overall score for the interview, from 0 to 100.'),
  strengths: z.array(z.string()).describe('A list of the candidate\'s strengths identified in the interview.'),
  weaknesses: z.array(z.string()).describe('A list of the candidate\'s weaknesses identified in the interview.'),
  idealAnswers: z.array(
    z.object({
      question: z.string().describe('The question asked by the AI.'),
      candidateResponse: z.string().describe('The response given by the candidate.'),
      idealResponse: z.string().describe('An ideal answer for the given question.'),
      feedback: z.string().describe('Specific feedback on the candidate\'s response to this question.'),
    })
  ).describe('A detailed breakdown of ideal answers for key questions.'),
});
export type InterviewFeedbackAnalysisOutput = z.infer<typeof InterviewFeedbackAnalysisOutputSchema>;

export async function interviewFeedbackAnalysis(input: InterviewFeedbackAnalysisInput): Promise<InterviewFeedbackAnalysisOutput> {
  return interviewFeedbackAnalysisFlow(input);
}

const interviewFeedbackAnalysisPrompt = ai.definePrompt({
  name: 'interviewFeedbackAnalysisPrompt',
  input: {schema: InterviewFeedbackAnalysisInputSchema},
  output: {schema: InterviewFeedbackAnalysisOutputSchema},
  prompt: `You are an expert interview coach specializing in providing constructive feedback.
Your goal is to analyze the provided interview transcript for a candidate applying for the role of '{{{jobRole}}}' in a '{{{interviewType}}}' interview.

Provide comprehensive feedback based on the full transcript, including:
1.  An overall score out of 100.
2.  A list of identified strengths.
3.  A list of identified weaknesses.
4.  For key questions, provide the original question, the candidate's response, an ideal response, and specific feedback on how the candidate's response could be improved.

Ensure the output is strictly in JSON format matching the defined schema.

Interview Transcript:
{{{interviewTranscript}}}'
`,
});

const interviewFeedbackAnalysisFlow = ai.defineFlow(
  {
    name: 'interviewFeedbackAnalysisFlow',
    inputSchema: InterviewFeedbackAnalysisInputSchema,
    outputSchema: InterviewFeedbackAnalysisOutputSchema,
  },
  async (input) => {
    const {output} = await interviewFeedbackAnalysisPrompt(input);
    return output!;
  }
);
