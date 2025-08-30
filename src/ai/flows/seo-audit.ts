'use server';
/**
 * @fileOverview An SEO audit tool AI agent.
 *
 * - seoAudit - A function that handles the SEO audit process.
 * - SeoAuditInput - The input type for the seoAudit function.
 * - SeoAuditOutput - The return type for the seoAudit function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SeoAuditInputSchema = z.object({
  gigTitle: z.string().describe('The title of the freelance gig to audit.'),
  gigDescription: z.string().describe('The description of the freelance gig to audit.'),
});
export type SeoAuditInput = z.infer<typeof SeoAuditInputSchema>;

const SeoAuditOutputSchema = z.object({
  seoScore: z.number().describe('The overall SEO score for the gig (0-100).'),
  keywordAnalysis: z.object({
    mainKeyword: z.string().describe('The main keyword identified from the gig content.'),
    suggestedKeywords: z.array(z.string()).describe('A list of suggested keywords to include.'),
  }),
  titleOptimization: z.string().describe('Suggestions for optimizing the gig title.'),
  descriptionOptimization: z.string().describe('Suggestions for optimizing the gig description.'),
  actionableTips: z.array(z.string()).describe('A list of actionable tips to improve the gig\'s SEO.'),
});
export type SeoAuditOutput = z.infer<typeof SeoAuditOutputSchema>;

export async function seoAudit(input: SeoAuditInput): Promise<SeoAuditOutput> {
  return seoAuditFlow(input);
}

const prompt = ai.definePrompt({
  name: 'seoAuditPrompt',
  input: {schema: SeoAuditInputSchema},
  output: {schema: SeoAuditOutputSchema},
  prompt: `You are an expert SEO analyzer for freelancer marketplace gigs (like Fiverr/Upwork). Analyze the provided gig title and description.

  Your analysis should include:
  1.  An overall SEO score from 0 to 100.
  2.  Keyword analysis: Identify the main keyword and suggest other relevant keywords.
  3.  Title optimization suggestions.
  4.  Description optimization suggestions.
  5.  A list of actionable tips for overall improvement.

  Gig Title: {{{gigTitle}}}
  Gig Description: {{{gigDescription}}}`,
});

const seoAuditFlow = ai.defineFlow(
  {
    name: 'seoAuditFlow',
    inputSchema: SeoAuditInputSchema,
    outputSchema: SeoAuditOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
