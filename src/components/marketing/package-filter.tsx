"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { type SamplePackage, typeLabels } from "@/lib/sample-packages";

const filterOptions = [
  { value: "ALL", label: "All" },
  { value: "FREE_RESOURCE", label: "Free" },
  { value: "COURSE", label: "Courses" },
  { value: "ONE_ON_ONE", label: "1-on-1" },
  { value: "GROUP_WORKSHOP", label: "Workshops" },
];

export function PackageFilter({ packages }: { packages: SamplePackage[] }) {
  const [activeFilter, setActiveFilter] = useState("ALL");

  const filtered =
    activeFilter === "ALL"
      ? packages
      : packages.filter((p) => p.type === activeFilter);

  return (
    <>
      {/* Filter tabs */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
        {filterOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setActiveFilter(opt.value)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeFilter === opt.value
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Package grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((pkg) => (
          <div
            key={pkg.id}
            className={`group relative rounded-xl border bg-card p-6 shadow-lg shadow-black/8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/12 dark:shadow-black/25 dark:hover:shadow-black/35 ${
              pkg.isFeatured ? "border-primary" : ""
            }`}
          >
            {pkg.isFeatured && (
              <div className="absolute -top-3 left-5">
                <Badge className="bg-primary text-primary-foreground shadow-sm">
                  Featured
                </Badge>
              </div>
            )}

            <div className="flex items-center justify-between">
              <Badge variant="outline">{typeLabels[pkg.type]}</Badge>
              <div className="text-right">
                <span className="text-3xl font-bold text-foreground">
                  {pkg.price === 0 ? "Free" : `$${pkg.price}`}
                </span>
                {pkg.price > 0 && (
                  <span className="block text-xs text-muted-foreground">
                    one-time
                  </span>
                )}
              </div>
            </div>

            <h3 className="mt-4 text-xl font-semibold text-foreground">
              {pkg.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {pkg.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {pkg.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <Button className="mt-6 w-full" asChild>
              <Link href={`/packages/${pkg.slug}`}>
                {pkg.price === 0 ? "Get Free Access" : "Get Started"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-muted-foreground">
          No packages found for this category.
        </p>
      )}
    </>
  );
}
