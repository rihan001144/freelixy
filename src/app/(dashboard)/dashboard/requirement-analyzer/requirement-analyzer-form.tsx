'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { analyzeRequirements, type AnalyzeRequirementsOutput } from '@/ai/flows/requirement-analyzer';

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
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Sparkles, Key, Target, Clock, DollarSign, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';

const formSchema = z.object({
  jobPost: z.string().min(50, { message: 'Please paste a job post with at least 50 characters.' }),
});

export function RequirementAnalyzerForm() {
  const [result, setResult] = useState<AnalyzeRequirementsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      jobPost: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const output = await analyzeRequirements(values);
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Failed to analyze requirements. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }

  const analysisItems = result ? [
    { 
        icon: <Key className="h-6 w-6 text-primary" />, 
        title: "Key Skills Required", 
        content: <div className="flex flex-wrap gap-2">{result.keySkills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}</div> 
    },
    { 
        icon: <Target className="h-6 w-6 text-primary" />, 
        title: "Client’s Main Pain Points", 
        content: <ul className="space-y-2">{result.painPoints.map((point, i) => <li key={i} className="flex items-start gap-2"><Check className="h-5 w-5 text-green-500 mt-0.5 shrink-0" /><span>{point}</span></li>)}</ul>
    },
    { 
        icon: <Lightbulb className="h-6 w-6 text-primary" />, 
        title: "Suggested Proposal Angle", 
        content: <p className="text-muted-foreground">{result.proposalAngle}</p>
    },
    { 
        icon: <Clock className="h-6 w-6 text-primary" />, 
        title: "Estimated Delivery Timeline", 
        content: <p className="font-semibold">{result.deliveryTimeline}</p> 
    },
    { 
        icon: <DollarSign className="h-6 w-6 text-primary" />, 
        title: "Recommended Pricing Range", 
        content: <p className="font-semibold">{result.pricingRange}</p> 
    },
  ] : [];

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-1 h-fit">
        <CardHeader>
          <CardTitle>Client Job Post</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="jobPost"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Paste the job description below</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Looking for an experienced web developer to build a modern e-commerce site..." className="min-h-[300px]" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? 'Analyzing...' : <> <Sparkles className="mr-2 h-4 w-4" /> Analyze Post </>}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="lg:col-span-2">
        {loading && (
          <div className="space-y-4">
             <Skeleton className="h-24 w-full" />
             <Skeleton className="h-32 w-full" />
             <Skeleton className="h-24 w-full" />
          </div>
        )}
        {result && (
          <div className="space-y-6">
             <Card>
                <CardHeader>
                    <CardTitle>Analysis Results</CardTitle>
                    <CardDescription>Here's a breakdown of the client's requirements to help you craft the perfect proposal.</CardDescription>
                </CardHeader>
            </Card>
            {analysisItems.map(item => (
                 <Card key={item.title}>
                    <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                        <div className="p-2 bg-primary/10 rounded-lg">{item.icon}</div>
                        <div className='flex-1'>
                            <CardTitle className="text-xl">{item.title}</CardTitle>
                            <div className="pt-2">{item.content}</div>
                        </div>
                    </CardHeader>
                </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
