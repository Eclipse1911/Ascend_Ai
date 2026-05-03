'use server';
/**
 * @fileOverview An AI agent for analyzing spoken responses in an interview context.
 *
 * - voiceResponseAnalysis - A function that handles the analysis of spoken responses.
 * - VoiceResponseAnalysisInput - The input type for the voiceResponseAnalysis function.
 * - VoiceResponseAnalysisOutput - The return type for the voiceResponseAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VoiceResponseAnalysisInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "The spoken response audio, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  transcript: z
    .string()
    .describe(
      'The transcribed text of the spoken response. This helps in analyzing content, tone, and pacing.'
    ),
  question: z.string().describe('The interview question that was asked.'),
});
export type VoiceResponseAnalysisInput = z.infer<
  typeof VoiceResponseAnalysisInputSchema
>;

const VoiceResponseAnalysisOutputSchema = z.object({
  clarityScore: z
    .number()
    .min(1)
    .max(5)
    .describe('A score from 1 to 5 indicating the clarity of the spoken response (5 being excellent).'),
  clarityFeedback: z
    .string()
    .describe('Detailed feedback on the clarity and articulation of the response.'),
  toneAnalysis: z
    .string()
    .describe(
      'Analysis of the tone of voice (e.g., confident, nervous, enthusiastic, monotonous).'
    ),
  pacingAnalysis: z
    .string()
    .describe(
      'Analysis of the speaking pace (e.g., too fast, too slow, well-paced), including recommendations.'
    ),
  overallInsights: z
    .string()
    .describe(
      'Overall insights into the delivery and communication style, beyond just the content of the answer.'
    ),
});
export type VoiceResponseAnalysisOutput = z.infer<
  typeof VoiceResponseAnalysisOutputSchema
>;

export async function voiceResponseAnalysis(
  input: VoiceResponseAnalysisInput
): Promise<VoiceResponseAnalysisOutput> {
  return voiceResponseAnalysisFlow(input);
}

const voiceResponseAnalysisPrompt = ai.definePrompt({
  name: 'voiceResponseAnalysisPrompt',
  input: {schema: VoiceResponseAnalysisInputSchema},
  output: {schema: VoiceResponseAnalysisOutputSchema},
  prompt: `You are an expert interview coach specialized in analyzing spoken communication.

Your task is to analyze a candidate's spoken response to an interview question, focusing specifically on clarity, tone, and pacing. Provide constructive feedback and insights to help the candidate improve their delivery.

Interview Question: {{{question}}}
Candidate's Transcribed Response: """{{{transcript}}}"""

Analyze the spoken response (provided as audio and transcript) and provide:
1. A clarity score from 1 to 5, where 5 is excellent.
2. Detailed feedback on the clarity and articulation.
3. Analysis of the candidate's tone of voice (e.g., confident, nervous, enthusiastic, monotonous).
4. Analysis of the candidate's speaking pace (e.g., too fast, too slow, well-paced), along with recommendations.
5. Overall insights into their delivery and communication style, focusing on how they present their answer, not just the content.

Audio of the spoken response: {{media url=audioDataUri}}`,
});

const voiceResponseAnalysisFlow = ai.defineFlow(
  {
    name: 'voiceResponseAnalysisFlow',
    inputSchema: VoiceResponseAnalysisInputSchema,
    outputSchema: VoiceResponseAnalysisOutputSchema,
  },
  async input => {
    const {output} = await voiceResponseAnalysisPrompt(input);
    return output!;
  }
);
