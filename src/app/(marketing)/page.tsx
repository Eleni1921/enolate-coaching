import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Users,
  Video,
  FileText,
  Check,
} from "lucide-react";
import {
  Sparkles,
  Download,
  CalendarCheck,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const packageTypes = [
  {
    icon: FileText,
    title: "Free Resources",
    description:
      "Downloadable guides, templates, and PDFs to kickstart your content creation journey.",
    badge: "Free",
  },
  {
    icon: BookOpen,
    title: "Self-Paced Courses",
    description:
      "Structured learning paths with curated resources and actionable steps.",
    badge: "Popular",
  },
  {
    icon: Video,
    title: "1-on-1 Coaching",
    description:
      "Personalized live sessions via Google Meet tailored to your goals.",
    badge: "Premium",
  },
  {
    icon: Users,
    title: "Group Workshops",
    description:
      "Collaborative live sessions with fellow creators. Learn, network, and grow together.",
    badge: "New",
  },
];

const steps = [
  {
    step: "01",
    icon: Sparkles,
    title: "Choose Your Package",
    description:
      "Browse our offerings and pick what fits your goals — from free resources to premium coaching.",
  },
  {
    step: "02",
    icon: Download,
    title: "Access Your Content",
    description:
      "Download resources instantly, schedule live sessions, and track your progress from your dashboard.",
  },
  {
    step: "03",
    icon: CalendarCheck,
    title: "Book & Learn",
    description:
      "Schedule 1-on-1 or group sessions, join live via Google Meet, and get personalized feedback.",
  },
  {
    step: "04",
    icon: TrendingUp,
    title: "Grow & Create",
    description:
      "Apply what you learn, refine your strategy, and watch your content creation skills soar.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-28 sm:py-40">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
        />
        {/* Dark overlay with gradient — readable text, visible image */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60 dark:from-black/70 dark:via-black/60 dark:to-black/75" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="mb-4 border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20">
              Content Creation Coaching
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Turn Your{" "}
              <span className="text-primary">
                Creative Passion
              </span>{" "}
              Into a Thriving Career
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/80">
              Expert coaching, proven resources, and personalized guidance to
              help you create content that stands out, grows your audience, and
              generates income.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/packages">
                  Explore Packages
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                asChild
              >
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="outline" className="mb-3">
              What We Offer
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Everything You Need to Succeed
            </h2>
            <p className="mt-4 text-muted-foreground">
              Choose from a range of packages designed for every stage of your
              content creation journey.
            </p>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {packageTypes.map((pkg) => (
              <div
                key={pkg.title}
                className="group rounded-xl border bg-card p-6 shadow-lg shadow-black/8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/15 dark:shadow-black/25 dark:hover:shadow-black/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <pkg.icon className="h-6 w-6 text-primary" />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {pkg.badge}
                  </Badge>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-card-foreground">
                  {pkg.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {pkg.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/packages">
                View All Packages
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t bg-muted/40 py-20 dark:bg-muted/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-5">
            {/* Left — section heading + image */}
            <div className="flex flex-col lg:col-span-2">
              <Badge variant="outline" className="mb-3 w-fit">
                How It Works
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Four Steps to Level Up
              </h2>
              <p className="mt-4 text-muted-foreground">
                From sign-up to skill mastery — here&apos;s how Enolate
                Coaching gets you there.
              </p>
              <Button className="mt-6 w-fit" size="lg" asChild>
                <Link href="/packages">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              {/* Coach image with decorative bubbles */}
              <div className="relative mt-8 hidden lg:block">
                {/* Abstract bubbles */}
                <div className="absolute -left-4 top-8 h-24 w-24 rounded-full bg-primary/10 blur-sm" />
                <div className="absolute -right-2 top-4 h-16 w-16 rounded-full bg-primary/15 blur-sm" />
                <div className="absolute bottom-12 left-10 h-20 w-20 rounded-full bg-primary/8 blur-sm" />
                <div className="absolute -bottom-2 right-8 h-12 w-12 rounded-full bg-primary/20" />
                <div className="absolute -left-2 bottom-1/3 h-10 w-10 rounded-full bg-primary/12" />
                <img
                  src="/images/pointing_girl.png"
                  alt="Coach guiding you through the steps"
                  className="relative h-auto w-full object-cover"
                />
              </div>
            </div>

            {/* Right — step cards with connecting line */}
            <div className="relative lg:col-span-3">
              {/* Vertical connecting line */}
              <div className="absolute bottom-0 left-6 top-0 w-px bg-border sm:left-8" />

              <div className="space-y-6">
                {steps.map((item, i) => (
                  <div key={item.step} className="relative flex gap-5 sm:gap-6">
                    {/* Number on the line */}
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-card text-sm font-bold text-primary shadow-md sm:h-16 sm:w-16 sm:text-base">
                      {item.step}
                    </div>

                    {/* Card */}
                    <div className="flex-1 rounded-xl border bg-card p-5 shadow-lg shadow-black/8 dark:shadow-black/25">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <item.icon className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden border-t py-16 sm:py-20">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/cta-bg.jpg')" }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-primary/60 dark:from-black/90 dark:via-black/80 dark:to-primary/70" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            {/* Left — headline and description */}
            <div>
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Ready to Start Creating?
              </h2>
              <p className="mt-4 text-lg leading-8 text-white/80">
                Join creators who have transformed their content strategy with
                expert guidance. Get free resources, book coaching sessions, and
                start building your audience today.
              </p>
            </div>

            {/* Right — action card */}
            <div className="rounded-xl border border-white/10 bg-white/10 p-8 backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-white">
                Start with a free account
              </h3>
              <ul className="mt-4 space-y-3">
                {[
                  "Access free downloadable resources",
                  "Browse all coaching packages",
                  "Book your first session",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-white/80"
                  >
                    <Check className="h-4 w-4 shrink-0 text-white" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/register">
                    Get Started for Free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <Link href="/packages">View Packages</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
