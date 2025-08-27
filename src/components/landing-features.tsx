import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, FileText, BarChart, PenSquare, Image as ImageIcon } from 'lucide-react';

const features = [
  {
    icon: <Bot className="w-8 h-8" />,
    title: 'Auto-Gig Generator',
    description: 'Generate complete, SEO-optimized gigs with titles, descriptions, packages, and FAQs in a single click.',
  },
  {
    icon: <PenSquare className="w-8 h-8" />,
    title: 'Profile Optimizer',
    description: 'Enhance your freelancer profile with strong keywords and a professional, friendly tone to attract clients.',
  },
  {
    icon: <FileText className="w-8 h-8" />,
    title: 'Proposal Writer',
    description: 'Create personalized and engaging proposals for job posts on Upwork and Fiverr, tailored to your skills.',
  },
  {
    icon: <BarChart className="w-8 h-8" />,
    title: 'SEO Audit',
    description: 'Analyze your existing gigs for SEO strength, get a score, and receive actionable improvement suggestions.',
  },
  {
    icon: <ImageIcon className="w-8 h-8" />,
    title: 'Thumbnail Maker',
    description: 'Design professional and eye-catching gig thumbnails with AI to increase your click-through rate.',
  },
];

export default function LandingFeatures() {
  return (
    <section id="features" className="container py-24 sm:py-32 space-y-8">
      <h2 className="text-3xl lg:text-4xl font-bold md:text-center">
        Our <span className="text-primary">Features</span>
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map(({ icon, title, description }) => (
          <Card key={title} className="bg-card/90 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-3 rounded-full bg-primary/10 text-primary">{icon}</div>
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>{description}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
