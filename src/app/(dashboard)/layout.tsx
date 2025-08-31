'use client';
import { SidebarNav } from '@/components/sidebar-nav';
import { DashboardHeader } from '@/components/dashboard-header';
import { useRequireAuth } from '@/hooks/use-auth';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { loading } = useRequireAuth();

  if (loading) {
    return (
       <div className="flex min-h-screen w-full bg-secondary/40">
        <aside className="hidden w-64 flex-col border-r bg-card sm:flex p-4 space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
        </aside>
        <div className="flex flex-1 flex-col">
            <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 sm:px-6">
                <Skeleton className="h-10 w-10 sm:hidden" />
                <div className='ml-auto flex items-center gap-4'>
                    <Skeleton className="h-8 w-32" />
                    <Skeleton className="h-9 w-9 rounded-full" />
                </div>
            </header>
            <main className="flex-1 p-4 md:p-8">
                <Skeleton className="h-full w-full" />
            </main>
        </div>
      </div>
    );
  }


  return (
    <div className="flex min-h-screen w-full bg-secondary/40">
      <SidebarNav />
      <div className="flex flex-1 flex-col">
        <DashboardHeader />
        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
