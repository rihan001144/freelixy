import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Freelixy Home">
       <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="32" height="32" rx="8" fill="hsl(var(--primary))"/>
        <path d="M16.5 7C13.6 7 12 8.5 12 10.5C12 12.5 13.6 14 16.5 14H19.5C21.9853 14 24 15.5 24 17.5C24 19.5 22 21 19.5 21H15.5C13.0147 21 11 19.5 11 17.5" stroke="hsl(var(--primary-foreground))" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M16.5 21V25" stroke="hsl(var(--primary-foreground))" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M14 25H19" stroke="hsl(var(--primary-foreground))" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
       </svg>
      <span className="text-lg font-bold tracking-tight text-foreground">Freelixy</span>
    </Link>
  );
}
