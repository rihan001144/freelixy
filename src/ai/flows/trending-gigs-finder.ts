'use server';
/**
 * @fileOverview A trending gigs finder AI agent.
 *
 * - findTrendingGigs - A function that handles finding trending gigs.
 * - FindTrendingGigsInput - The input type for the findTrendingGigs function.
 * - FindTrendingGigsOutput - The return type for the findTrendingGigs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FindTrendingGigsInputSchema = z.object({
  field: z.string().describe('The field or industry to search for trending gigs in (e.g., "web development", "graphic design").'),
});
export type FindTrendingGigsInput = z.infer<typeof FindTrendingGigsInputSchema>;

const FindTrendingGigsOutputSchema = z.object({
  gigs: z.array(
    z.object({
      title: z.string().describe('The title of the trending gig.'),
      description: z.string().describe('A brief description of the gig and why it is trending.'),
      category: z.string().describe('The category of the gig.'),
    })
  ).describe('A list of trending gigs with titles, descriptions, and categories.'),
});
export type FindTrendingGigsOutput = z.infer<typeof FindTrendingGigsOutputSchema>;

export async function findTrendingGigs(input: FindTrendingGigsInput): Promise<FindTrendingGigsOutput> {
  return findTrendingGigsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'findTrendingGigsPrompt',
  input: {schema: FindTrendingGigsInputSchema},
  output: {schema: FindTrendingGigsOutputSchema},
  prompt: `You are an expert market analyst for freelance platforms like Fiverr and Upwork. Your task is to identify the top 5 trending gigs in the following field: {{{field}}}.

  For each gig, provide a catchy title, a brief description explaining what the service is and why it's currently trending (e.g., new technology, market demand), and a suitable service category.`,
});

const findTrendingGigsFlow = ai.defineFlow(
  {
    name: 'findTrendingGigsFlow',
    inputSchema: FindTrendingGigsInputSchema,
    outputSchema: FindTrendingGigsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
