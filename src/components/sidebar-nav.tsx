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
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Logo } from './logo';
import { cn } from '@/lib/utils';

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
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 flex-col border-r bg-card sm:flex">
        <div className="flex items-center h-16 border-b px-6">
            <Logo />
        </div>
        <nav className="flex flex-col gap-1 p-4">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-primary/10",
                pathname === item.href && "bg-primary/10 text-primary"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-1 p-4">
             <Link
                href="#"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-primary/10"
              >
                <Settings className="h-5 w-5" />
                <span>Settings</span>
              </Link>
        </div>
    </aside>
  );
}
