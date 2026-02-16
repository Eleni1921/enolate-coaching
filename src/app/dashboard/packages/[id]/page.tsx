import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  ArrowLeft,
  FileText,
  BookOpen,
  Video,
  Users,
  Download,
  File,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ResourceList } from "@/components/dashboard/resource-list";

const typeLabels: Record<string, string> = {
  FREE_RESOURCE: "Free Resource",
  COURSE: "Course",
  ONE_ON_ONE: "1-on-1 Coaching",
  GROUP_WORKSHOP: "Group Workshop",
};

function getTypeIcon(type: string) {
  switch (type) {
    case "FREE_RESOURCE":
      return FileText;
    case "COURSE":
      return BookOpen;
    case "ONE_ON_ONE":
      return Video;
    case "GROUP_WORKSHOP":
      return Users;
    default:
      return FileText;
  }
}

function formatFileSize(bytes: number | null): string {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function DashboardPackageDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const { id } = await params;
  const userId = session.user.id;

  // Verify user owns this package
  const purchase = await prisma.purchase.findUnique({
    where: {
      userId_packageId: { userId, packageId: id },
    },
  });

  if (!purchase || purchase.status !== "COMPLETED") {
    notFound();
  }

  // Fetch package with resources
  const pkg = await prisma.package.findUnique({
    where: { id },
    include: {
      resources: { orderBy: { order: "asc" } },
    },
  });

  if (!pkg) notFound();

  // Fetch progress
  const progress = await prisma.userProgress.findUnique({
    where: {
      userId_packageId: { userId, packageId: id },
    },
  });

  const completedResourceIds: string[] = progress?.completedResources
    ? JSON.parse(progress.completedResources)
    : [];

  const totalResources = pkg.resources.length;
  const completedCount = completedResourceIds.length;
  const progressPercent =
    totalResources > 0
      ? Math.round((completedCount / totalResources) * 100)
      : 0;

  const features: string[] = pkg.features ? JSON.parse(pkg.features) : [];
  const TypeIcon = getTypeIcon(pkg.type);

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link
        href="/dashboard/packages"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        My Packages
      </Link>

      {/* Package header */}
      <div className="rounded-xl border bg-card p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <TypeIcon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold text-foreground">
                  {pkg.title}
                </h1>
                <Badge variant="outline">{typeLabels[pkg.type]}</Badge>
              </div>
              <p className="mt-1 text-muted-foreground">{pkg.description}</p>
            </div>
          </div>
        </div>

        {/* Progress */}
        {totalResources > 0 && (
          <div className="mt-6">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">
                Progress: {completedCount}/{totalResources} resources
              </span>
              <span className="font-semibold text-primary">
                {progressPercent}%
              </span>
            </div>
            <div className="mt-2 h-2 w-full rounded-full bg-muted">
              <div
                className="h-2 rounded-full bg-primary transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* About section */}
      {pkg.longDescription && (
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">
            About This Package
          </h2>
          <p className="mt-3 leading-7 text-muted-foreground">
            {pkg.longDescription}
          </p>
          {features.length > 0 && (
            <>
              <Separator className="my-4" />
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {feature}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Resources */}
      {pkg.resources.length > 0 && (
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              Resources
            </h2>
            <span className="text-sm text-muted-foreground">
              {completedCount} of {totalResources} completed
            </span>
          </div>
          <Separator className="my-4" />
          <ResourceList
            packageId={pkg.id}
            resources={pkg.resources.map((r) => ({
              id: r.id,
              title: r.title,
              description: r.description,
              type: r.type,
              fileName: r.fileName,
              fileSize: r.fileSize,
              fileSizeFormatted: formatFileSize(r.fileSize),
            }))}
            completedResourceIds={completedResourceIds}
          />
        </div>
      )}
    </div>
  );
}
