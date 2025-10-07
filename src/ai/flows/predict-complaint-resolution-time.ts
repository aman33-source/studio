'use server';
/**
 * @fileOverview Predicts the complaint resolution time based on historical data and AI.
 *
 * - predictComplaintResolutionTime - A function that predicts the resolution time for a new complaint.
 * - PredictComplaintResolutionTimeInput - The input type for the predictComplaintResolutionTime function.
 * - PredictComplaintResolutionTimeOutput - The return type for the predictComplaintResolutionTime function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictComplaintResolutionTimeInputSchema = z.object({
  complaintType: z.string().describe('The type of the complaint.'),
  department: z.string().describe('The department the complaint is related to.'),
  description: z.string().describe('The description of the complaint.'),
});
export type PredictComplaintResolutionTimeInput = z.infer<
  typeof PredictComplaintResolutionTimeInputSchema
>;

const PredictComplaintResolutionTimeOutputSchema = z.object({
  estimatedResolutionTime: z
    .string()
    .describe(
      'The estimated time to resolve the complaint, in days.  Include units in the string.'
    ),
  confidenceLevel: z
    .string()
    .describe(
      'A qualitative assessment of the confidence level in the estimated resolution time (e.g., High, Medium, Low).'
    ),
});
export type PredictComplaintResolutionTimeOutput = z.infer<
  typeof PredictComplaintResolutionTimeOutputSchema
>;

export async function predictComplaintResolutionTime(
  input: PredictComplaintResolutionTimeInput
): Promise<PredictComplaintResolutionTimeOutput> {
  return predictComplaintResolutionTimeFlow(input);
}

const predictComplaintResolutionTimePrompt = ai.definePrompt({
  name: 'predictComplaintResolutionTimePrompt',
  input: {schema: PredictComplaintResolutionTimeInputSchema},
  output: {schema: PredictComplaintResolutionTimeOutputSchema},
  prompt: `You are an AI assistant tasked with predicting the resolution time for new complaints based on historical data. Consider the complaint type, department, and description to estimate the resolution time in days and provide a confidence level for your estimate.\n\nComplaint Type: {{{complaintType}}}\nDepartment: {{{department}}}\nDescription: {{{description}}}\n\nProvide the estimated resolution time and confidence level. Include units (e.g. days, weeks) in the estimatedResolutionTime.  The confidenceLevel should be High, Medium, or Low.\n\nEstimated Resolution Time: {{estimatedResolutionTime}}\nConfidence Level: {{confidenceLevel}}`,
});

const predictComplaintResolutionTimeFlow = ai.defineFlow(
  {
    name: 'predictComplaintResolutionTimeFlow',
    inputSchema: PredictComplaintResolutionTimeInputSchema,
    outputSchema: PredictComplaintResolutionTimeOutputSchema,
  },
  async input => {
    const {output} = await predictComplaintResolutionTimePrompt(input);
    return output!;
  }
);
