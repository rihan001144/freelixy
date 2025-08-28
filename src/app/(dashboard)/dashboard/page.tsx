import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Bot,
  PenSquare,
  FileText,
  BarChart,
  ImageIcon,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: <Bot className="w-8 h-8 text-primary" />,
    title: 'Gig Generator',
    description: 'Create SEO-optimized gigs in one click.',
    href: '/dashboard/gig-generator',
    glowColor: 'from-purple-500/50 to-purple-500/0'
  },
  {
    icon: <PenSquare className="w-8 h-8 text-primary" />,
    title: 'Profile Optimizer',
    description: 'Enhance your profile to attract more clients.',
    href: '/dashboard/profile-optimizer',
    glowColor: 'from-blue-500/50 to-blue-500/0'
  },
  {
    icon: <FileText className="w-8 h-8 text-primary" />,
    title: 'Proposal Writer',
    description: 'Generate winning proposals instantly.',
    href: '/dashboard/proposal-writer',
    glowColor: 'from-green-500/50 to-green-500/0'
  },
  {
    icon: <BarChart className="w-8 h-8 text-primary" />,
    title: 'SEO Audit Tool',
    description: 'Analyze and improve your gig SEO.',
    href: '/dashboard/seo-audit',
    glowColor: 'from-yellow-500/50 to-yellow-500/0'
  },
  {
    icon: <ImageIcon className="w-8 h-8 text-primary" />,
    title: 'Thumbnail Maker',
    description: 'Design click-worthy gig thumbnails.',
    href: '/dashboard/thumbnail-maker',
    glowColor: 'from-pink-500/50 to-pink-500/0'
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-primary" />,
    title: 'Trending Gigs',
    description: 'Discover the most in-demand gigs.',
    href: '/dashboard/trending-gigs',
    glowColor: 'from-red-500/50 to-red-500/0'
  },
]

export default function DashboardPage() {
  return (
    <div className="grid gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back!</h1>
        <p className="text-muted-foreground">Here are your AI tools to supercharge your freelance career.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <Card key={feature.title} className="group relative overflow-hidden bg-secondary/50 border-border/50 hover:border-primary/50 transition-all duration-300">
             <div className={`absolute -inset-px bg-gradient-to-r ${feature.glowColor} rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
            <CardHeader>
              <div className="p-3 rounded-full bg-primary/10 self-start">
                {feature.icon}
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <CardTitle className="text-xl">{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
            <div className="p-6 pt-0">
               <Button variant="ghost" asChild className="p-0 h-auto text-primary">
                <Link href={feature.href}>
                  Use Tool <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
