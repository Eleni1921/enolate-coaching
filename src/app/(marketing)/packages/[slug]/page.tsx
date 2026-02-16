import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Users, Video, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { samplePackages, typeLabels } from "@/lib/sample-packages";
import { PurchaseButton } from "@/components/marketing/purchase-button";

// TODO: Replace with generateMetadata using DB query
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pkg = samplePackages.find((p) => p.slug === slug);
  if (!pkg) return { title: "Package Not Found" };
  return {
    title: `${pkg.title} — Enolate Coaching`,
    description: pkg.description,
  };
}

function getTypeIcon(type: string) {
  switch (type) {
    case "FREE_RESOURCE":
      return FileText;
    case "COURSE":
      return FileText;
    case "ONE_ON_ONE":
      return Video;
    case "GROUP_WORKSHOP":
      return Users;
    default:
      return FileText;
  }
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = samplePackages.find((p) => p.slug === slug);

  if (!pkg) notFound();

  const TypeIcon = getTypeIcon(pkg.type);
  const relatedPackages = samplePackages.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href="/packages"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          All Packages
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Left — Main content */}
          <div className="lg:col-span-2">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="outline">{typeLabels[pkg.type]}</Badge>
              {pkg.isFeatured && (
                <Badge className="bg-primary text-primary-foreground">
                  Featured
                </Badge>
              )}
            </div>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground">
              {pkg.title}
            </h1>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              {pkg.description}
            </p>

            <Separator className="my-8" />

            {/* Long description */}
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                About This Package
              </h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                {pkg.longDescription}
              </p>
            </div>

            {/* What's included */}
            <div className="mt-10">
              <h2 className="text-xl font-semibold text-foreground">
                What&apos;s Included
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {pkg.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Features */}
            <div className="mt-10">
              <h2 className="text-xl font-semibold text-foreground">
                Key Features
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {pkg.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 rounded-lg border bg-card p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <TypeIcon className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Pricing card (sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 rounded-xl border bg-card p-6 shadow-lg shadow-black/8 dark:shadow-black/25">
              <div className="text-center">
                <span className="text-5xl font-bold text-foreground">
                  {pkg.price === 0 ? "Free" : `$${pkg.price}`}
                </span>
                {pkg.price > 0 && (
                  <span className="block text-sm text-muted-foreground">
                    one-time payment
                  </span>
                )}
              </div>

              <Separator className="my-6" />

              <ul className="space-y-3">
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

              <div className="mt-6">
                <PurchaseButton
                  packageId={pkg.id}
                  packageSlug={pkg.slug}
                  price={pkg.price}
                />
              </div>

              {pkg.price > 0 && (
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Secure payment via Stripe. Instant access after purchase.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Related Packages */}
        <Separator className="my-16" />
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Other Packages You Might Like
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPackages.map((related) => (
              <Link
                key={related.slug}
                href={`/packages/${related.slug}`}
                className="group rounded-xl border bg-card p-6 shadow-lg shadow-black/8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/12 dark:shadow-black/25 dark:hover:shadow-black/35"
              >
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-xs">
                    {typeLabels[related.type]}
                  </Badge>
                  <span className="text-lg font-bold text-foreground">
                    {related.price === 0 ? "Free" : `$${related.price}`}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-foreground group-hover:text-primary">
                  {related.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {related.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
