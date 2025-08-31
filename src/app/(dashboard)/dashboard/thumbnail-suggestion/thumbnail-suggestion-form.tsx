'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { thumbnailSuggestion, type ThumbnailSuggestionOutput } from '@/ai/flows/thumbnail-suggestion';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Copy, Sparkles, Pencil, Type, Palette, LayoutTemplate } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';

const formSchema = z.object({
  gigTitle: z.string().min(10, { message: 'Please enter a title with at least 10 characters.' }),
});

export function ThumbnailSuggestionForm() {
  const [result, setResult] = useState<ThumbnailSuggestionOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      gigTitle: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const output = await thumbnailSuggestion(values);
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Failed to generate suggestions. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }

  const handleCopy = () => {
    if (result) {
        const textToCopy = `
Thumbnail Text: ${result.thumbnailText}
Font & Style: ${result.fontStyle}
Color Combinations: ${result.colorCombinations}
Layout Tip: ${result.layoutTip}
        `.trim();
      navigator.clipboard.writeText(textToCopy);
      toast({ title: 'Copied results to clipboard!' });
    }
  };

  const suggestionItems = result ? [
    {
        icon: <Pencil className="h-6 w-6 text-primary" />,
        title: "Catchy Thumbnail Text",
        content: result.thumbnailText
    },
    {
        icon: <Type className="h-6 w-6 text-primary" />,
        title: "Recommended Font & Style",
        content: result.fontStyle
    },
    {
        icon: <Palette className="h-6 w-6 text-primary" />,
        title: "Best Color Combinations",
        content: result.colorCombinations
    },
     {
        icon: <LayoutTemplate className="h-6 w-6 text-primary" />,
        title: "Layout Tip",
        content: result.layoutTip
    }
  ] : [];

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-1 h-fit">
        <CardHeader>
          <CardTitle>Gig Title</CardTitle>
          <CardDescription>Enter the title of your gig to get suggestions.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="gigTitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Gig Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., I will design a modern logo for your business" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? 'Generating...' : <> <Sparkles className="mr-2 h-4 w-4" /> Get Suggestions </>}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="lg:col-span-2">
        {loading && (
           <div className="space-y-4">
             <Skeleton className="h-24 w-full" />
             <Skeleton className="h-24 w-full" />
             <Skeleton className="h-24 w-full" />
             <Skeleton className="h-24 w-full" />
          </div>
        )}
        {result && (
          <div className="space-y-6">
             <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Suggestion Results</CardTitle>
                        <CardDescription>Use these ideas to create a high-impact thumbnail.</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleCopy}><Copy className="mr-2 h-4 w-4" /> Copy</Button>
                </CardHeader>
            </Card>
            <div className="space-y-4">
                {suggestionItems.map(item => (
                    <Card key={item.title}>
                        <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                            <div className="p-2 bg-primary/10 rounded-lg">{item.icon}</div>
                            <div className='flex-1'>
                                <CardTitle className="text-xl">{item.title}</CardTitle>
                                <p className="text-muted-foreground pt-2">{item.content}</p>
                            </div>
                        </CardHeader>
                    </Card>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
