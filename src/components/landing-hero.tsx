import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function LandingHero() {
  return (
    <section className="container grid place-items-center py-20 md:py-32 gap-10">
      <div className="text-center lg:text-start space-y-6 col-span-2">
        <main className="text-5xl md:text-6xl font-bold text-center">
          <h1>Create SEO-Optimized</h1>
          <h2 className="inline">
            <span className="inline bg-gradient-to-r from-primary/80 to-primary bg-clip-text text-transparent">
              Freelance Gigs
            </span>{' '}
            Instantly 🚀
          </h2>
        </main>
        <p className="text-xl text-muted-foreground md:w-10/12 mx-auto lg:mx-0 text-center">
          Build high-converting Fiverr & Upwork gigs in 1-click with AI. Generate optimized titles, descriptions, pricing packages, and proposals that win clients.
        </p>
        <div className="space-y-4 md:space-y-0 md:space-x-4 text-center">
          <Button className="w-full md:w-1/3" asChild>
            <Link href="/signup">Get Started Free</Link>
          </Button>
        </div>
      </div>
      <div className="shadow-inner_md"></div>
    </section>
  );
}
