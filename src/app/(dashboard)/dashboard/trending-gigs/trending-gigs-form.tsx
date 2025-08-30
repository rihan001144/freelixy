'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { findTrendingGigs, type FindTrendingGigsOutput } from '@/ai/flows/trending-gigs-finder';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sparkles, TrendingUp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';

const formSchema = z.object({
  field: z.string().min(2, { message: 'Please enter a field of interest.' }),
});

export function TrendingGigsForm() {
  const [result, setResult] = useState<FindTrendingGigsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      field: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const output = await findTrendingGigs(values);
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Failed to find trending gigs. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Find Your Next Big Opportunity</CardTitle>
          <CardDescription>Enter a field or industry to discover hot and trending gig ideas.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-end gap-4">
              <FormField
                control={form.control}
                name="field"
                render={({ field }) => (
                  <FormItem className="flex-grow">
                    <FormLabel>Field of Interest</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., AI, Video Editing, SEO" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading}>
                {loading ? 'Searching...' : <> <Sparkles className="mr-2 h-4 w-4" /> Find Gigs </>}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div>
        {loading && (
          <div className="grid md:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
                <Card key={i}>
                    <CardHeader>
                        <Skeleton className="h-6 w-3/4" />
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                    </CardContent>
                </Card>
            ))}
          </div>
        )}
        {result && (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold flex items-center"><TrendingUp className="mr-2 h-6 w-6 text-primary" /> Top Trending Gigs</h3>
            <div className="grid md:grid-cols-2 gap-6">
                {result.gigs.map((gig, index) => (
                    <Card key={index} className="flex flex-col">
                        <CardHeader>
                            <CardTitle>{gig.title}</CardTitle>
                             <Badge variant="secondary" className="w-fit">{gig.category}</Badge>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-muted-foreground">{gig.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
