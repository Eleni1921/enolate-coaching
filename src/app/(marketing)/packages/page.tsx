import type { Metadata } from "next";
import { samplePackages } from "@/lib/sample-packages";
import { PackageFilter } from "@/components/marketing/package-filter";

export const metadata: Metadata = {
  title: "Packages & Pricing — Enolate Coaching",
  description:
    "Browse coaching packages, free resources, self-paced courses, 1-on-1 sessions, and group workshops for content creators.",
};

export default function PackagesPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            Packages & Pricing
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Find the perfect package for your content creation journey. Start
            free or go premium for personalized coaching.
          </p>
        </div>

        {/* Filter + grid */}
        <PackageFilter packages={samplePackages} />
      </div>
    </div>
  );
}
