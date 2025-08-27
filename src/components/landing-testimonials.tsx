import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const testimonials = [
  {
    name: 'Sarah L.',
    avatar: 'SL',
    title: 'Top-rated Developer',
    description: "Freelixy is a game-changer! I generated a new gig and landed two high-paying clients within a week. The SEO optimization is pure magic.",
  },
  {
    name: 'Mark C.',
    avatar: 'MC',
    title: 'Graphic Designer',
    description: 'As a designer, writing is not my strong suit. This tool creates amazing gig descriptions that sound professional and attract clients. Highly recommended!',
  },
  {
    name: 'Jessica P.',
    avatar: 'JP',
    title: 'Marketing Expert',
    description: "I've saved countless hours on writing proposals. The AI proposal writer is incredibly accurate and helps me stand out from the competition.",
  },
];

export default function LandingTestimonials() {
  return (
    <section id="testimonials" className="container py-24 sm:py-32">
      <div className="text-center mb-8">
        <h2 className="text-3xl lg:text-4xl font-bold">
          What Our <span className="text-primary">Users</span> Say
        </h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map(({ name, avatar, title, description }) => (
          <Card key={name}>
            <CardHeader className="flex flex-row items-center gap-4 pb-2">
              <Avatar>
                <AvatarImage
                  alt={name}
                  src="https://picsum.photos/40/40"
                  data-ai-hint="profile picture"
                />
                <AvatarFallback>{avatar}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <CardTitle className="text-lg">{name}</CardTitle>
                <CardDescription>{title}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>{description}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
