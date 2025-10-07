
'use server';
/**
 * @fileOverview Suggests the appropriate department for a complaint using AI.
 *
 * - suggestDepartment - A function that suggests a department based on the complaint description.
 * - SuggestDepartmentInput - The input type for the suggestDepartment function.
 * - SuggestDepartmentOutput - The return type for the suggestDepartment function.
 */

import { ai } from '@/ai/genkit';
import { departments } from '@/lib/data';
import { z } from 'genkit';

const SuggestDepartmentInputSchema = z.object({
  complaintDescription: z
    .string()
    .describe('The detailed description of the complaint.'),
});
export type SuggestDepartmentInput = z.infer<
  typeof SuggestDepartmentInputSchema
>;

const SuggestDepartmentOutputSchema = z.object({
  suggestedDepartment: z
    .string()
    .describe('The suggested department for the complaint.'),
});
export type SuggestDepartmentOutput = z.infer<
  typeof SuggestDepartmentOutputSchema
>;

export async function suggestDepartment(
  input: SuggestDepartmentInput
): Promise<SuggestDepartmentOutput> {
  return suggestDepartmentFlow(input);
}

const suggestDepartmentPrompt = ai.definePrompt({
  name: 'suggestDepartmentPrompt',
  input: { schema: SuggestDepartmentInputSchema },
  output: { schema: SuggestDepartmentOutputSchema },
  prompt: `You are an AI assistant for a public grievance redressal system. Your task is to suggest the most appropriate department for a given complaint.

Analyze the following complaint description and choose one of the departments from the provided list.

Available Departments:
${departments.join('\n')}

Complaint Description:
"{{{complaintDescription}}}"

Based on the description, which single department is the best fit? Respond with the department name only.`,
});

const suggestDepartmentFlow = ai.defineFlow(
  {
    name: 'suggestDepartmentFlow',
    inputSchema: SuggestDepartmentInputSchema,
    outputSchema: SuggestDepartmentOutputSchema,
  },
  async (input) => {
    const { output } = await suggestDepartmentPrompt(input);
    return output!;
  }
);
