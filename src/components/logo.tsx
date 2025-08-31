import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Freelixy Home">
       <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="32" height="32" rx="8" fill="hsl(var(--primary))"/>
        <path d="M9.5 20V12.937C9.5 12.385 9.702 11.855 10.066 11.455L14.434 6.545C14.798 6.145 15.341 5.922 15.909 5.922C16.477 5.922 17.02 6.145 17.384 6.545L21.752 11.455C22.116 11.855 22.318 12.385 22.318 12.937V20C22.318 20.828 21.646 21.5 20.818 21.5H18.682C17.854 21.5 17.182 20.828 17.182 20V16.625C17.182 16.073 16.98 15.543 16.616 15.143L15.909 14.36C15.545 13.96 15.002 13.737 14.434 13.737C13.866 13.737 13.323 13.96 12.959 14.36L12.252 15.143C11.888 15.543 11.686 16.073 11.686 16.625V20C11.686 20.828 11.014 21.5 10.186 21.5H9.5V20ZM14.091 21.5V26H17.727V21.5H14.091Z" fill="hsl(var(--primary-foreground))"/>
       </svg>
      <span className="text-lg font-bold tracking-tight text-foreground">Freelixy</span>
    </Link>
  );
}
