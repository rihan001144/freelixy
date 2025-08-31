'use server';
/**
 * @fileOverview A client requirement analyzer AI agent.
 *
 * - analyzeRequirements - A function that handles the requirement analysis process.
 * - AnalyzeRequirementsInput - The input type for the analyzeRequirements function.
 * - AnalyzeRequirementsOutput - The return type for the analyzeRequirements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeRequirementsInputSchema = z.object({
  jobPost: z.string().describe('The client job post to analyze.'),
});
export type AnalyzeRequirementsInput = z.infer<typeof AnalyzeRequirementsInputSchema>;

const AnalyzeRequirementsOutputSchema = z.object({
  keySkills: z.array(z.string()).describe('A list of the essential skills and tools needed for the job.'),
  painPoints: z.array(z.string()).describe('A list of the main pain points the client is facing.'),
  proposalAngle: z.string().describe('A suggested angle for how the freelancer should pitch themselves to win the job.'),
  deliveryTimeline: z.string().describe('A reasonable estimated delivery timeframe for the project.'),
  pricingRange: z.string().describe('A competitive recommended pricing range for the project.'),
});
export type AnalyzeRequirementsOutput = z.infer<typeof AnalyzeRequirementsOutputSchema>;

export async function analyzeRequirements(input: AnalyzeRequirementsInput): Promise<AnalyzeRequirementsOutput> {
  return analyzeRequirementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeRequirementsPrompt',
  input: {schema: AnalyzeRequirementsInputSchema},
  output: {schema: AnalyzeRequirementsOutputSchema},
  prompt: `You are an expert freelancing consultant and client requirement analyzer.
Your task is to carefully read the given job post and break it down into clear insights for a freelancer.

Job Post: {{{jobPost}}}

Output format:
1. 🔑 Key Skills Required (list the essential skills/tools needed)
2. 📌 Client’s Main Pain Points (what exactly the client is struggling with or needs solved)
3. 💡 Suggested Proposal Angle (how the freelancer should pitch themselves to win this job)
4. 🕒 Estimated Delivery Timeline (reasonable time frame based on industry standards)
5. 💲 Recommended Pricing Range (competitive price suggestion based on market rates)

Be precise, professional, and freelancer-friendly.`,
});

const analyzeRequirementsFlow = ai.defineFlow(
  {
    name: 'analyzeRequirementsFlow',
    inputSchema: AnalyzeRequirementsInputSchema,
    outputSchema: AnalyzeRequirementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
