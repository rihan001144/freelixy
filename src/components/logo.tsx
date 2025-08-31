import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Freelixy Home">
      <span className="text-lg font-bold tracking-tight text-foreground">Freelixy</span>
    </Link>
  );
}
