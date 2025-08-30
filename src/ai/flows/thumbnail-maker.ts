'use server';
/**
 * @fileOverview A thumbnail maker AI agent.
 *
 * - thumbnailMaker - A function that handles the thumbnail generation process.
 * - ThumbnailMakerInput - The input type for the thumbnailMaker function.
 * - ThumbnailMakerOutput - The return type for the thumbnailMaker function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ThumbnailMakerInputSchema = z.object({
  prompt: z.string().describe('A prompt describing the desired thumbnail image.'),
  text: z.string().describe('The text to include in the thumbnail image.'),
});
export type ThumbnailMakerInput = z.infer<typeof ThumbnailMakerInputSchema>;

const ThumbnailMakerOutputSchema = z.object({
  imageUrl: z.string().describe('The data URI of the generated thumbnail image.'),
});
export type ThumbnailMakerOutput = z.infer<typeof ThumbnailMakerOutputSchema>;

export async function thumbnailMaker(input: ThumbnailMakerInput): Promise<ThumbnailMakerOutput> {
  return thumbnailMakerFlow(input);
}

const thumbnailMakerFlow = ai.defineFlow(
  {
    name: 'thumbnailMakerFlow',
    inputSchema: ThumbnailMakerInputSchema,
    outputSchema: ThumbnailMakerOutputSchema,
  },
  async ({prompt, text}) => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: `Create a visually appealing, professional, and click-worthy gig thumbnail for a freelancer marketplace like Fiverr or Upwork. The thumbnail should be eye-catching and clearly communicate the service offered.

      Design prompt: "${prompt}"
      
      Include the following text in the image, making it a prominent and readable part of the design: "${text}"
      
      The thumbnail should be clean, modern, and high-resolution.`,
      config: {
        responseModalities: ['IMAGE', 'TEXT'],
      },
    });
    if (!media.url) {
      throw new Error('Image generation failed.');
    }
    return {imageUrl: media.url};
  }
);
