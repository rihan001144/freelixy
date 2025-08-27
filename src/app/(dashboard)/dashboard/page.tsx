import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Copy } from 'lucide-react';

const trendingGigs = [
    { title: "AI-Powered Content Creation", category: "Writing & Translation", reason: "High demand for AI-driven content marketing." },
    { title: "Custom GPT Development", category: "Programming & Tech", reason: "Businesses are looking for custom AI solutions." },
    { title: "Short-form Video Editing", category: "Video & Animation", reason: "Rise of TikTok, Reels, and YouTube Shorts." },
    { title: "Sustainable Product Consulting", category: "Business", reason: "Growing consumer focus on eco-friendly products." },
];

const generationHistory = [
    { type: "Gig Generation", date: "2024-05-20", status: "Completed" },
    { type: "Proposal", date: "2024-05-19", status: "Completed" },
    { type: "Profile Optimization", date: "2024-05-18", status: "Completed" },
]

export default function DashboardPage() {
  return (
    <div className="grid gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Trending Gig Ideas</CardTitle>
          <CardDescription>
            Stay ahead of the curve with these high-demand gig ideas.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {trendingGigs.map(gig => (
                <Card key={gig.title}>
                    <CardHeader>
                        <CardTitle className="text-base">{gig.title}</CardTitle>
                        <Badge variant="secondary" className="w-fit">{gig.category}</Badge>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">{gig.reason}</p>
                    </CardContent>
                </Card>
            ))}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Recent History</CardTitle>
          <CardDescription>
            Your previously generated content.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {generationHistory.map(item => (
                <TableRow key={item.date}>
                    <TableCell>{item.type}</TableCell>
                    <TableCell>{item.date}</TableCell>
                    <TableCell><Badge variant="outline">{item.status}</Badge></TableCell>
                    <TableCell>
                        <Button variant="ghost" size="icon">
                            <Copy className="h-4 w-4"/>
                        </Button>
                    </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
