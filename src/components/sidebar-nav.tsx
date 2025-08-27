import Link from 'next/link';
import {
  Bot,
  PenSquare,
  FileText,
  BarChart,
  ImageIcon,
  TrendingUp,
  Settings,
  Home,
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Logo } from './logo';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Dashboard' },
  { href: '/dashboard/gig-generator', icon: Bot, label: 'Gig Generator' },
  { href: '/dashboard/profile-optimizer', icon: PenSquare, label: 'Profile Optimizer' },
  { href: '/dashboard/proposal-writer', icon: FileText, label: 'Proposal Writer' },
  { href: '/dashboard/seo-audit', icon: BarChart, label: 'SEO Audit' },
  { href: '/dashboard/thumbnail-maker', icon: ImageIcon, label: 'Thumbnail Maker' },
  { href: '/dashboard/trending-gigs', icon: TrendingUp, label: 'Trending Gigs' },
];

export function SidebarNav() {
  return (
    <aside className="hidden w-16 flex-col border-r bg-background sm:flex">
      <TooltipProvider>
        <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
          <Link href="/dashboard" className="mb-4">
             <div className="rounded-lg bg-primary/20 p-2">
                <Bot className="h-6 w-6 text-primary" />
             </div>
            <span className="sr-only">Freelixy</span>
          </Link>
          {navItems.map((item) => (
            <Tooltip key={item.label}>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
                >
                  <item.icon className="h-5 w-5" />
                  <span className="sr-only">{item.label}</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">{item.label}</TooltipContent>
            </Tooltip>
          ))}
        </nav>
        <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
              >
                <Settings className="h-5 w-5" />
                <span className="sr-only">Settings</span>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right">Settings</TooltipContent>
          </Tooltip>
        </nav>
      </TooltipProvider>
    </aside>
  );
}
