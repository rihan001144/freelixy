'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { writeProposal, type WriteProposalOutput } from '@/ai/flows/proposal-writer';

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
import { Copy, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';

const formSchema = z.object({
  jobPost: z.string().min(50, { message: 'Please paste a job post with at least 50 characters.' }),
  userSkills: z.string().min(2, { message: 'Please list some skills to highlight.' }),
});

export function ProposalWriterForm() {
  const [result, setResult] = useState<WriteProposalOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      jobPost: '',
      userSkills: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const output = await writeProposal(values);
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Failed to write proposal. Please try again.',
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
          <CardTitle>Job & Skill Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="jobPost"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Paste Job Post</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Looking for a skilled React developer for a short-term project..." className="min-h-[200px]" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="userSkills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Skills to Highlight</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., UI/UX Design, Figma" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? 'Writing...' : <> <Sparkles className="mr-2 h-4 w-4" /> Write Proposal </>}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="lg:col-span-2">
        {loading && (
            <Skeleton className="h-[400px] w-full" />
        )}
        {result && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Generated Proposal</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => handleCopy(result.proposal)}><Copy className="h-4 w-4" /></Button>
            </CardHeader>
            <CardContent>
              <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: result.proposal.replace(/\n/g, '<br />') }} />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
