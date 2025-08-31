'use client';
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
  LogOut,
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
import { Input } from './ui/input';
import { useAuth } from '@/hooks/use-auth';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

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
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: "Logged out",
        description: "You have been successfully logged out.",
      });
      router.push('/login');
    } catch (error) {
      toast({
        title: "Logout failed",
        description: "An error occurred during logout. Please try again.",
        variant: "destructive",
      });
    }
  };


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
              <Link href="/" className="flex items-center gap-2" aria-label="Freelixy Home">
                <span className="text-lg font-bold tracking-tight text-foreground">Freelixy</span>
              </Link>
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
                 <AvatarImage src={user?.photoURL ?? ''} alt={user?.displayName ?? 'User'} />
                <AvatarFallback className='bg-primary/20 text-primary font-semibold text-lg border-2 border-primary/50 shadow-inner_sm'>
                   {user?.displayName?.charAt(0).toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{user?.displayName || 'My Account'}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="mailto:contact.freelixy@gmail.com">Support</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
