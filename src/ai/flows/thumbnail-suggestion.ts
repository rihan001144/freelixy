'use server';
/**
 * @fileOverview A thumbnail text and font suggestion AI agent.
 *
 * - thumbnailSuggestion - A function that handles the thumbnail suggestion process.
 * - ThumbnailSuggestionInput - The input type for the thumbnailSuggestion function.
 * - ThumbnailSuggestionOutput - The return type for the thumbnailSuggestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ThumbnailSuggestionInputSchema = z.object({
  gigTitle: z.string().describe('The gig title to generate suggestions for.'),
});
export type ThumbnailSuggestionInput = z.infer<typeof ThumbnailSuggestionInputSchema>;

const ThumbnailSuggestionOutputSchema = z.object({
    thumbnailText: z.string().describe('A catchy, short (2-4 words) version of the gig title for the thumbnail.'),
    fontStyle: z.string().describe('The recommended font style (e.g., bold sans-serif, modern, handwritten).'),
    colorCombinations: z.string().describe('The best color combinations (2-3 strong, professional colors).'),
    layoutTip: z.string().describe('A tip on how to arrange text and visuals for maximum click-through rate (CTR).'),
});
export type ThumbnailSuggestionOutput = z.infer<typeof ThumbnailSuggestionOutputSchema>;

export async function thumbnailSuggestion(input: ThumbnailSuggestionInput): Promise<ThumbnailSuggestionOutput> {
  return thumbnailSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'thumbnailSuggestionPrompt',
  input: {schema: ThumbnailSuggestionInputSchema},
  output: {schema: ThumbnailSuggestionOutputSchema},
  prompt: `You are an expert in Fiverr/Upwork gig design and thumbnail optimization.
Your task is to generate creative thumbnail text, font, and color suggestions for a given gig title.

Gig Title: {{{gigTitle}}}

Output format:
1. Catchy Thumbnail Text (short, powerful 2-4 words version of the gig title)
2. Recommended Font & Style (e.g., bold sans serif, modern, handwritten, futuristic, etc.)
3. Best Color Combinations (2-3 strong colors that are eye-catching but professional)
4. Layout Tip (how to arrange text, icons, and visuals on the thumbnail for maximum CTR)

Keep the output simple, professional, and tailored to Fiverr/Upwork marketplace standards.`,
});

const thumbnailSuggestionFlow = ai.defineFlow(
  {
    name: 'thumbnailSuggestionFlow',
    inputSchema: ThumbnailSuggestionInputSchema,
    outputSchema: ThumbnailSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
