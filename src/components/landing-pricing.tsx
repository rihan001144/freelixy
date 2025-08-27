import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

export default function LandingPricing() {
  return (
    <section id="pricing" className="container py-24 sm:py-32">
      <h2 className="text-3xl lg:text-4xl font-bold text-center mb-8">
        Get Started for <span className="text-primary">Free</span>
      </h2>
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="flex item-center justify-between">
            Free Plan
            <span className="text-3xl font-bold">$0/month</span>
          </CardTitle>
          <CardDescription>
            Perfect for getting started and exploring our powerful AI tools. No credit card required.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-primary" />
            <p>10 AI Generations per month</p>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-primary" />
            <p>Access to all AI tools</p>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-primary" />
            <p>Save generation history</p>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full" asChild>
            <Link href="/signup">Get Started Free</Link>
          </Button>
        </CardFooter>
      </Card>
    </section>
  );
}
