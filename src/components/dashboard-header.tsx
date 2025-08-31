import Link from 'next/link';
import {
  Bot,
  PenSquare,
  FileText,
  BarChart,
  ImageIcon,
  TrendingUp,
  PanelLeft,
  User,
  Home,
  LayoutGrid,
  Search,
  MessageSquare,
  Target,
  Type,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Logo } from './logo';
import { Input } from './ui/input';

const mobileNavItems = [
  { href: '/dashboard', icon: Home, label: 'Dashboard' },
  { href: '/dashboard/gig-generator', icon: Bot, label: 'Gig Generator' },
  {
    href: '/dashboard/profile-optimizer',
    icon: PenSquare,
    label: 'Profile Optimizer',
  },
  {
    href: '/dashboard/proposal-writer',
    icon: FileText,
    label: 'Proposal Writer',
  },
  { href: '/dashboard/seo-audit', icon: BarChart, label: 'SEO Audit' },
  {
    href: '/dashboard/thumbnail-maker',
    icon: ImageIcon,
    label: 'Thumbnail Maker',
  },
  { href: '/dashboard/thumbnail-suggestion', icon: Type, label: 'Thumbnail Suggestion' },
  { href: '/dashboard/trending-gigs', icon: TrendingUp, label: 'Trending Gigs' },
  { href: '/dashboard/requirement-analyzer', icon: Target, label: 'Requirement Analyzer' },
];

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 sm:px-6">
      <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline" className="sm:hidden">
            <PanelLeft className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="sm:max-w-xs bg-card">
          <SheetHeader className='border-b pb-4'>
            <SheetTitle>
              <Logo />
            </SheetTitle>
          </SheetHeader>
          <nav className="grid gap-2 text-lg font-medium mt-4">
            {mobileNavItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-4 rounded-lg px-3 py-2 text-muted-foreground hover:text-primary"
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
      <div className="relative flex-1 md:grow-0">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search features..."
          className="w-full rounded-lg bg-secondary pl-8 md:w-[200px] lg:w-[336px]"
        />
      </div>

      <div className="flex items-center gap-4 ml-auto">
         <Badge variant="outline" className="whitespace-nowrap border-primary/50 text-primary">7/10 generations left</Badge>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="overflow-hidden rounded-full"
            >
              <Avatar className='h-9 w-9'>
                <AvatarFallback className='bg-primary/20 text-primary font-semibold text-lg border-2 border-primary/50 shadow-inner_sm'>
                  U
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href="mailto:contact.freelixy@gmail.com">Support</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/login">Logout</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
