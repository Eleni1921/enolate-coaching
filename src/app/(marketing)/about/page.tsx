import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About — Enolate Coaching",
  description:
    "Learn about Enolate Coaching — expert content creation coaching, personalized strategy, and a supportive creator community.",
};

export default function AboutPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            About Me
          </h1>
          <div className="mt-8 space-y-6 text-muted-foreground">
            <p className="text-lg leading-8">
              Welcome to <strong className="text-foreground">Enolate Coaching</strong> — we&apos;re
              passionate about helping creators turn their ideas into impactful
              content.
            </p>
            <p className="leading-7">
              With years of experience in content strategy, social media growth,
              and digital storytelling, I&apos;ve helped dozens of creators find
              their voice, build their audience, and monetize their skills.
            </p>
            <p className="leading-7">
              I believe everyone has a unique story to tell. My role is to help
              you tell it in a way that resonates, engages, and grows. Whether
              you&apos;re just starting out or looking to take your content to
              the next level, I have a package designed for you.
            </p>
          </div>

          {/* What I Offer */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-foreground">
              What I Bring to the Table
            </h2>
            <ul className="mt-6 space-y-4">
              {[
                "Personalized content strategy tailored to your niche and goals",
                "Hands-on feedback during live 1-on-1 and group sessions",
                "Actionable resources — templates, guides, and checklists you can use immediately",
                "A supportive community of fellow creators to learn and grow with",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-muted-foreground"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="mt-12 rounded-lg border bg-muted/50 p-8 text-center">
            <h3 className="text-xl font-semibold text-foreground">
              Ready to work together?
            </h3>
            <p className="mt-2 text-muted-foreground">
              Check out my packages or reach out directly — I&apos;d love to hear
              about your content goals.
            </p>
            <div className="mt-6 flex items-center justify-center gap-4">
              <Button asChild>
                <Link href="/packages">
                  View Packages
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/contact">Contact Me</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
