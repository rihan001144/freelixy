'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { profileOptimizer, type ProfileOptimizerOutput } from '@/ai/flows/profile-optimizer';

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
import { Check, Copy, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';

const formSchema = z.object({
  profileBio: z.string().min(50, { message: 'Please enter a bio with at least 50 characters.' }),
});

export function ProfileOptimizerForm() {
  const [result, setResult] = useState<ProfileOptimizerOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      profileBio: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const output = await profileOptimizer(values);
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Failed to optimize profile. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: 'Copied to clipboard!' });
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-1 h-fit">
        <CardHeader>
          <CardTitle>Your Profile Bio</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="profileBio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Paste your bio below</FormLabel>
                    <FormControl>
                      <Textarea placeholder="I'm a full-stack developer with 5 years of experience..." className="min-h-[200px]" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? 'Optimizing...' : <> <Sparkles className="mr-2 h-4 w-4" /> Optimize Bio </>}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="lg:col-span-2">
        {loading && (
          <div className="space-y-4">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
        )}
        {result && (
          <div className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Optimized Profile Bio</CardTitle>
                <Button variant="ghost" size="icon" onClick={() => handleCopy(result.optimizedProfileBio)}><Copy className="h-4 w-4" /></Button>
              </CardHeader>
              <CardContent>
                <div className="prose dark:prose-invert" dangerouslySetInnerHTML={{ __html: result.optimizedProfileBio.replace(/\n/g, '<br />') }} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Analysis & Suggestions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-semibold">SEO Score</h4>
                    <span className="text-lg font-bold text-primary">{result.seoScore}/100</span>
                  </div>
                  <Progress value={result.seoScore} />
                </div>
                <div>
                    <h4 className="font-semibold mb-2">Suggestions for Improvement</h4>
                    <ul className="space-y-2">
                        {result.suggestions.map((suggestion, index) => (
                            <li key={index} className="flex items-start gap-2">
                                <Check className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                                <span className="text-muted-foreground">{suggestion}</span>
                            </li>
                        ))}
                    </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
