import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Freelixy Home">
       <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="32" height="32" rx="8" fill="hsl(var(--primary))"/>
        <path d="M11 9H21V13H15V17H19V21H15V25H11V9Z" fill="hsl(var(--primary-foreground))"/>
       </svg>
      <span className="text-lg font-bold tracking-tight text-foreground">Freelixy</span>
    </Link>
  );
}
