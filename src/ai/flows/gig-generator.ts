'use server';
/**
 * @fileOverview Gig generator AI agent.
 *
 * - generateGig - A function that handles the gig generation process.
 * - GenerateGigInput - The input type for the generateGig function.
 * - GenerateGigOutput - The return type for the generateGig function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateGigInputSchema = z.object({
  category: z.string().describe('The service category for the gig.'),
  skills: z.string().describe('The skills required for the gig.'),
  experience: z.string().describe('The level of experience for the gig (e.g., entry-level, intermediate, expert).'),
  deliveryTime: z.string().describe('The delivery time for the gig (e.g., 2 days, 1 week).'),
  pricing: z.string().describe('The pricing idea for the gig.'),
});
export type GenerateGigInput = z.infer<typeof GenerateGigInputSchema>;

const GenerateGigOutputSchema = z.object({
  gigTitle: z.string().describe('A catchy and SEO-optimized gig title.'),
  gigDescription: z.string().describe('A detailed and SEO-optimized gig description.'),
  packages: z.array(
    z.object({
      name: z.string().describe('The name of the package (e.g., Basic, Standard, Premium).'),
      features: z.string().describe('The features included in the package.'),
      pricing: z.string().describe('The price of the package.'),
    })
  ).describe('Three packages (Basic/Standard/Premium) with features and pricing.'),
  faqs: z.array(
    z.object({
      question: z.string().describe('A frequently asked question.'),
      answer: z.string().describe('The answer to the frequently asked question.'),
    })
  ).describe('A list of frequently asked questions and their answers (at least 3).'),
  tags: z.array(z.string()).describe('Five optimized tags/keywords for the gig.'),
  thumbnailIdea: z.string().describe('An idea for the gig thumbnail text.'),
});
export type GenerateGigOutput = z.infer<typeof GenerateGigOutputSchema>;

export async function generateGig(input: GenerateGigInput): Promise<GenerateGigOutput> {
  return generateGigFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateGigPrompt',
  input: {schema: GenerateGigInputSchema},
  output: {schema: GenerateGigOutputSchema},
  prompt: `You are an expert Fiverr/Upwork gig creator. Generate a highly SEO-optimized gig for [CATEGORY]. User skills: [SKILLS]. Experience: [LEVEL]. Delivery time: [DELIVERY]. Pricing idea: [PRICE].

Output:
1. Catchy Gig Title
2. SEO Optimized Description
3. 3 Packages (Basic/Standard/Premium with features & pricing)
4. FAQs (at least 3)
5. 5 Optimized Tags/Keywords
6. Thumbnail Text Idea

Here is the input:

CATEGORY: {{{category}}}
SKILLS: {{{skills}}}
LEVEL: {{{experience}}}
DELIVERY: {{{deliveryTime}}}
PRICE: {{{pricing}}}`,
});

const generateGigFlow = ai.defineFlow(
  {
    name: 'generateGigFlow',
    inputSchema: GenerateGigInputSchema,
    outputSchema: GenerateGigOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
