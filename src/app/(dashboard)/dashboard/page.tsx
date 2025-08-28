import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Copy,
  MessageSquare,
  Settings,
  ShoppingCart,
  X,
} from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { GigCard } from '@/components/gig-card';

const gigs = [
  {
    title: 'Fueatiing Gigs',
    description: "Brees e obsi n&s Relelvies",
    category: 'Vibrations',
    imageUrl: 'https://picsum.photos/400/300?random=1',
    imageHint: 'abstract neon',
    button1: {
      label: 'FoOM/nod',
      icon: <ShoppingCart className="h-4 w-4" />
    },
    button2: {
      label: 'Shoany',
      icon: <Settings className="h-4 w-4" />
    }
  },
  {
    title: 'Freatiing Gigs',
    description: "Presee'e obd n&s Akielvies",
    category: 'Shoutpot',
    imageUrl: 'https://picsum.photos/400/300?random=2',
    imageHint: 'abstract circuit',
    button1: {
      label: 'Forcarnod',
       icon: <ShoppingCart className="h-4 w-4" />
    },
    button2: {
      label: 'VVenny',
      icon: <Settings className="h-4 w-4" />
    }
  },
   {
    title: 'Greaunhi Wark',
    description: "Grese'e dos dors",
    category: 'Orbestrion',
    imageUrl: 'https://picsum.photos/400/300?random=3',
    imageHint: 'woman smoking',
    button1: {
      label: 'FoCaWood',
       icon: <ShoppingCart className="h-4 w-4" />
    },
    button2: null
  },
   {
    title: 'Prereluure Vigs',
    description: "Greee's aird Dors",
    category: 'Technobale',
    imageUrl: 'https://picsum.photos/400/300?random=4',
    imageHint: 'woman portrait',
    button1: {
      label: 'ForoaVoced',
       icon: <ShoppingCart className="h-4 w-4" />
    },
    button2: null
  },
]

export default function DashboardPage() {
  return (
    <div className="grid gap-8">
      <Card className="bg-primary/90 text-primary-foreground overflow-hidden">
        <div className="grid md:grid-cols-2 items-center">
          <div className="p-8 md:p-12 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              Freeluzlion Deischang
            </h2>
            <p className="text-lg text-primary-foreground/80">
              Poonmisl wishing thert voofloarstur off lor peimy ahg hoai
              mare do ea tahapдрат
            </p>
          </div>
          <div className="relative h-64 md:h-full">
            <Image
              src="https://picsum.photos/400/500"
              alt="Welcome banner"
              fill
              className="object-cover"
              data-ai-hint="portrait man"
            />
             <Button variant="ghost" size="icon" className="absolute top-4 right-4 text-white hover:bg-white/20 hover:text-white">
                <X className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </Card>

      <div className="flex items-center justify-between">
          <div>
            <h3 className='text-xl font-bold'>Sel Maaco lo</h3>
            <p className="text-muted-foreground">Colt/pey Wertilov</p>
          </div>
          <div className='flex items-center gap-2'>
            <Button variant="outline" size="icon"><Copy className='w-4 h-4' /></Button>
            <Button variant="outline" size="icon"><MessageSquare className='w-4 h-4' /></Button>
          </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {gigs.map((gig) => (
          <GigCard key={gig.title} gig={gig} />
        ))}
      </div>
    </div>
  );
}
