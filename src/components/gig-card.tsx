'use client'

import Image from "next/image"
import { Badge } from "./ui/badge"
import { Card, CardContent } from "./ui/card"
import { Button } from "./ui/button"

interface Gig {
    title: string;
    description: string;
    category: string;
    imageUrl: string;
    imageHint: string;
    button1: {
      label: string;
      icon: React.ReactNode;
    } | null
     button2: {
      label: string;
      icon: React.ReactNode;
    } | null
}

export function GigCard({ gig }: { gig: Gig }) {
    return (
        <Card className="overflow-hidden group">
            <div className="relative h-48">
                <Image src={gig.imageUrl} alt={gig.title} layout="fill" objectFit="cover" data-ai-hint={gig.imageHint} />
                <Badge variant="secondary" className="absolute top-3 right-3">{gig.category}</Badge>
            </div>
            <CardContent className="p-4 space-y-4">
                <div className="space-y-1">
                    <h3 className="font-bold text-lg">{gig.title}</h3>
                    <p className="text-sm text-muted-foreground">{gig.description}</p>
                </div>
                 <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>Baal</span>
                    <span className="text-primary">•</span>
                    <span>Frebhiniay</span>
                </div>

                <div className="space-y-2">
                    {gig.button1 && (
                        <Button className="w-full">
                            {gig.button1.icon}
                            <span>{gig.button1.label}</span>
                        </Button>
                    )}
                     {gig.button2 && (
                        <Button variant="secondary" className="w-full">
                             {gig.button2.icon}
                            <span>{gig.button2.label}</span>
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
