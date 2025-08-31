import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Logo } from "@/components/logo"
import LandingFooter from "@/components/landing-footer"
import LandingHeader from "@/components/landing-header"
import LandingHero from "@/components/landing-hero"
import LandingFeatures from "@/components/landing-features"
import LandingTestimonials from "@/components/landing-testimonials"
import LandingPricing from "@/components/landing-pricing"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <LandingHeader />
      <main className="flex-1">
        <LandingHero />
        <LandingFeatures />
        <LandingTestimonials />
        <LandingPricing />
      </main>
      <LandingFooter />
    </div>
  )
}
