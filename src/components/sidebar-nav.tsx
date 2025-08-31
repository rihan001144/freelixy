'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bot,
  PenSquare,
  FileText,
  BarChart,
  ImageIcon,
  TrendingUp,
  Settings,
  Home,
  Target,
  Type,
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Dashboard' },
  { href: '/dashboard/gig-generator', icon: Bot, label: 'Gig Generator' },
  { href: '/dashboard/profile-optimizer', icon: PenSquare, label: 'Profile Optimizer' },
  { href: '/dashboard/proposal-writer', icon: FileText, label: 'Proposal Writer' },
  { href: '/dashboard/seo-audit', icon: BarChart, label: 'SEO Audit' },
  { href: '/dashboard/thumbnail-maker', icon: ImageIcon, label: 'Thumbnail Maker' },
  { href: '/dashboard/thumbnail-suggestion', icon: Type, label: 'Thumbnail Suggestion' },
  { href: '/dashboard/trending-gigs', icon: TrendingUp, label: 'Trending Gigs' },
  { href: '/dashboard/requirement-analyzer', icon: Target, label: 'Requirement Analyzer' },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 flex-col border-r bg-card sm:flex">
        <div className="flex items-center h-16 border-b px-6">
            <Link href="/" className="flex items-center gap-2" aria-label="Freelixy Home">
                <span className="text-lg font-bold tracking-tight text-foreground">Freelixy</span>
            </Link>
        </div>
        <nav className="flex flex-col gap-1 p-4">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-primary/10",
                pathname === item.href && "bg-primary/10 text-primary font-medium"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-1 p-4">
        </div>
    </aside>
  );
}
