import Link from 'next/link';

export default function LandingFooter() {
  return (
    <footer className="container flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
      <div className="flex items-center">
         <Link href="/" className="flex items-center gap-2" aria-label="Freelixy Home">
            <span className="text-lg font-bold tracking-tight text-foreground">Freelixy</span>
          </Link>
      </div>
      <p className="text-sm text-muted-foreground sm:ml-auto">
        &copy; {new Date().getFullYear()} Freelixy. All rights reserved.
      </p>
    </footer>
  );
}
