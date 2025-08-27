'use server';
/**
 * @fileOverview A profile optimizer AI agent.
 *
 * - profileOptimizer - A function that handles the profile optimization process.
 * - ProfileOptimizerInput - The input type for the profileOptimizer function.
 * - ProfileOptimizerOutput - The return type for the profileOptimizer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProfileOptimizerInputSchema = z.object({
  profileBio: z.string().describe('The freelancer profile bio to optimize.'),
});
export type ProfileOptimizerInput = z.infer<typeof ProfileOptimizerInputSchema>;

const ProfileOptimizerOutputSchema = z.object({
  optimizedProfileBio: z.string().describe('The optimized freelancer profile bio.'),
  seoScore: z.number().describe('The SEO score of the optimized profile bio (0-100).'),
  suggestions: z.array(z.string()).describe('A list of suggestions for further improvement.'),
});
export type ProfileOptimizerOutput = z.infer<typeof ProfileOptimizerOutputSchema>;

export async function profileOptimizer(input: ProfileOptimizerInput): Promise<ProfileOptimizerOutput> {
  return profileOptimizerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'profileOptimizerPrompt',
  input: {schema: ProfileOptimizerInputSchema},
  output: {schema: ProfileOptimizerOutputSchema},
  prompt: `You are an SEO expert specializing in optimizing freelancer profiles for platforms like Fiverr and Upwork.

  Optimize the following freelancer profile bio for SEO strength, readability, and overall appeal to potential clients.
  Provide an SEO score (0-100) for the optimized profile bio.
  Also, provide a list of suggestions for further improvement.

  Profile Bio: {{{profileBio}}}`,
});

const profileOptimizerFlow = ai.defineFlow(
  {
    name: 'profileOptimizerFlow',
    inputSchema: ProfileOptimizerInputSchema,
    outputSchema: ProfileOptimizerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
