'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { thumbnailMaker, type ThumbnailMakerOutput } from '@/ai/flows/thumbnail-maker';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import { Input } from '@/components/ui/input';

const formSchema = z.object({
  prompt: z.string().min(10, { message: 'Please enter a prompt with at least 10 characters.' }),
  text: z.string().min(2, { message: 'Please enter text for the thumbnail.' }),
});

export function ThumbnailMakerForm() {
  const [result, setResult] = useState<ThumbnailMakerOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: '',
      text: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const output = await thumbnailMaker(values);
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Failed to generate thumbnail. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }

  const handleDownload = () => {
    if (result?.imageUrl) {
      const link = document.createElement('a');
      link.href = result.imageUrl;
      link.download = 'freelixy-thumbnail.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
       toast({ title: 'Downloaded thumbnail!' });
    }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-1 h-fit">
        <CardHeader>
          <CardTitle>Thumbnail Prompt</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="prompt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Describe your thumbnail design</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., A modern, minimalist logo design for a tech startup on a dark background" className="min-h-[150px]" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="text"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Text for Thumbnail</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Pro Web Design" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? 'Generating...' : <> <Sparkles className="mr-2 h-4 w-4" /> Generate Thumbnail </>}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="lg:col-span-2">
        {loading && (
            <Skeleton className="aspect-video w-full rounded-lg" />
        )}
        {result?.imageUrl && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Generated Thumbnail</CardTitle>
              <Button variant="outline" size="sm" onClick={handleDownload}><Download className="mr-2 h-4 w-4" /> Download</Button>
            </CardHeader>
            <CardContent>
              <Image 
                src={result.imageUrl} 
                alt="Generated thumbnail"
                width={1280}
                height={720}
                className="rounded-md aspect-video object-cover"
               />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
