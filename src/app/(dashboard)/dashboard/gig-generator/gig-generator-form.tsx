'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateGig, type GenerateGigOutput } from '@/ai/flows/gig-generator';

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
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Copy, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';

const formSchema = z.object({
  category: z.string().min(2, { message: 'Category is required.' }),
  skills: z.string().min(2, { message: 'Please list some skills.' }),
  experience: z.string().min(2, { message: 'Experience level is required.' }),
  deliveryTime: z.string().min(2, { message: 'Delivery time is required.' }),
  pricing: z.string().min(2, { message: 'Please provide a pricing idea.' }),
});

export function GigGeneratorForm() {
  const [result, setResult] = useState<GenerateGigOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      category: '',
      skills: '',
      experience: 'Intermediate',
      deliveryTime: '',
      pricing: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const output = await generateGig(values);
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Failed to generate gig. Please try again.',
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
          <CardTitle>Gig Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Service Category</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Web Development" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="skills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Skills</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., React, Next.js, TypeScript" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="experience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Experience Level</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Expert" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="deliveryTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Delivery Time</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 3 days" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="pricing"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pricing Idea</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., $500 for a basic site" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? 'Generating...' : <> <Sparkles className="mr-2 h-4 w-4" /> Generate Gig </>}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="lg:col-span-2">
        {loading && (
          <div className="space-y-4">
             <Skeleton className="h-12 w-full" />
             <Skeleton className="h-40 w-full" />
             <div className="grid md:grid-cols-3 gap-4">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-48 w-full" />
             </div>
          </div>
        )}
        {result && (
          <div className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Generated Gig Title</CardTitle>
                <Button variant="ghost" size="icon" onClick={() => handleCopy(result.gigTitle)}><Copy className="h-4 w-4" /></Button>
              </CardHeader>
              <CardContent>
                <p className="text-lg">{result.gigTitle}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Gig Description</CardTitle>
                 <Button variant="ghost" size="icon" onClick={() => handleCopy(result.gigDescription)}><Copy className="h-4 w-4" /></Button>
              </CardHeader>
              <CardContent>
                <div className="prose dark:prose-invert" dangerouslySetInnerHTML={{ __html: result.gigDescription.replace(/\n/g, '<br />') }} />
              </CardContent>
            </Card>
            
            <div>
              <h3 className="text-2xl font-bold mb-4">Packages</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {result.packages.map((pkg, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle>{pkg.name}</CardTitle>
                      <p className="text-2xl font-bold">{pkg.pricing}</p>
                    </CardHeader>
                    <CardContent>
                      <p>{pkg.features}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>FAQs</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {result.faqs.map((faq, index) => (
                    <AccordionItem value={`item-${index}`} key={index}>
                      <AccordionTrigger>{faq.question}</AccordionTrigger>
                      <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tags / Keywords</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {result.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </CardContent>
            </Card>
             <Card>
              <CardHeader>
                <CardTitle>Thumbnail Idea</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{result.thumbnailIdea}</p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
