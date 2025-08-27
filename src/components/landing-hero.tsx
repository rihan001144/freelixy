import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function LandingHero() {
  return (
    <section className="container grid lg:grid-cols-2 place-items-center py-20 md:py-32 gap-10">
      <div className="text-center lg:text-start space-y-6">
        <main className="text-5xl md:text-6xl font-bold">
          <h1>Create SEO-Optimized</h1>
          <h2 className="inline">
            <span className="inline bg-gradient-to-r from-primary/80 to-primary bg-clip-text text-transparent">
              Freelance Gigs
            </span>{' '}
            Instantly 🚀
          </h2>
        </main>
        <p className="text-xl text-muted-foreground md:w-10/12 mx-auto lg:mx-0">
          Build high-converting Fiverr & Upwork gigs in 1-click with AI. Generate optimized titles, descriptions, pricing packages, and proposals that win clients.
        </p>
        <div className="space-y-4 md:space-y-0 md:space-x-4">
          <Button className="w-full md:w-1/3" asChild>
            <Link href="/signup">Get Started Free</Link>
          </Button>
           <Button variant="outline" className="w-full md:w-1/3" asChild>
            <Link href="#">Watch Demo</Link>
          </Button>
        </div>
      </div>
      <div className="z-10">
        <Image
          src="https://picsum.photos/800/600"
          alt="Hero Image"
          width={800}
          height={600}
          className="rounded-lg shadow-lg"
          data-ai-hint="freelancer workspace"
        />
      </div>
      <div className="shadow-inner_md"></div>
    </section>
  );
}
