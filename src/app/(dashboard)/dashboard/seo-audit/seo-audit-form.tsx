'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { seoAudit, type SeoAuditOutput } from '@/ai/flows/seo-audit';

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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Copy, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';

const formSchema = z.object({
    gigTitle: z.string().min(10, { message: 'Please enter a title with at least 10 characters.' }),
    gigDescription: z.string().min(50, { message: 'Please enter a description with at least 50 characters.' }),
});

export function SeoAuditForm() {
  const [result, setResult] = useState<SeoAuditOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      gigTitle: '',
      gigDescription: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const output = await seoAudit(values);
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Failed to audit gig. Please try again.',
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
          <CardTitle>Gig to Audit</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
               <FormField
                control={form.control}
                name="gigTitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gig Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., I will create a stunning modern website" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="gigDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gig Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Paste your full gig description here..." className="min-h-[200px]" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? 'Auditing...' : <> <Sparkles className="mr-2 h-4 w-4" /> Audit SEO </>}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="lg:col-span-2">
        {loading && (
          <div className="space-y-4">
             <Skeleton className="h-24 w-full" />
             <Skeleton className="h-48 w-full" />
             <Skeleton className="h-48 w-full" />
          </div>
        )}
        {result && (
          <div className="space-y-6">
             <Card>
              <CardHeader>
                <CardTitle>SEO Score</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-lg font-bold text-primary">{result.seoScore}/100</span>
                  </div>
                  <Progress value={result.seoScore} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Keyword Analysis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                    <h4 className="font-semibold mb-2">Main Keyword</h4>
                    <Badge variant="default">{result.keywordAnalysis.mainKeyword}</Badge>
                </div>
                 <div>
                    <h4 className="font-semibold mb-2">Suggested Keywords</h4>
                    <div className="flex flex-wrap gap-2">
                        {result.keywordAnalysis.suggestedKeywords.map((keyword) => (
                            <Badge key={keyword} variant="secondary">{keyword}</Badge>
                        ))}
                    </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Optimization Suggesions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div>
                    <h4 className="font-semibold mb-2">Title Optimization</h4>
                    <p className="text-muted-foreground">{result.titleOptimization}</p>
                 </div>
                 <div>
                    <h4 className="font-semibold mb-2">Description Optimization</h4>
                    <p className="text-muted-foreground">{result.descriptionOptimization}</p>
                 </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Actionable Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                    {result.actionableTips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-2">
                            <Check className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                            <span className="text-muted-foreground">{tip}</span>
                        </li>
                    ))}
                </ul>
              </CardContent>
            </Card>

          </div>
        )}
      </div>
    </div>
  );
}
