import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Freelixy Home">
       <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="32" height="32" rx="8" fill="hsl(var(--primary))"/>
        <path d="M22.0001 10.5V6H13.5001C10.1864 6 7.50006 8.68629 7.50006 12V26H12.0001V18H18.0001V26H22.5001V18H24.0001V13.5H22.0001V10.5ZM12.0001 13.5V12C12.0001 11.1716 12.6716 10.5 13.5001 10.5H17.5001V13.5H12.0001Z" fill="hsl(var(--primary-foreground))"/>
       </svg>
      <span className="text-lg font-bold tracking-tight text-foreground">Freelixy</span>
    </Link>
  );
}
