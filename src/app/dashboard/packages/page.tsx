import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import {
  Package,
  ArrowRight,
  FileText,
  BookOpen,
  Video,
  Users,
  Check,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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

export default async function DashboardPackagesPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const userId = session.user.id;

  const purchases = await prisma.purchase.findMany({
    where: { userId, status: "COMPLETED" },
    include: {
      package: {
        include: { resources: { select: { id: true } } },
      },
    },
    orderBy: { purchasedAt: "desc" },
  });

  const progressRecords = await prisma.userProgress.findMany({
    where: { userId },
  });

  const progressMap = new Map(
    progressRecords.map((p) => [p.packageId, p])
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">My Packages</h1>
        <Button asChild variant="outline" size="sm">
          <Link href="/packages">Browse More</Link>
        </Button>
      </div>

      {purchases.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {purchases.map((purchase) => {
            const pkg = purchase.package;
            const progress = progressMap.get(pkg.id);
            const totalResources = pkg.resources.length;
            const completedResources = progress?.completedResources
              ? (JSON.parse(progress.completedResources) as string[]).length
              : 0;
            const progressPercent =
              totalResources > 0
                ? Math.round((completedResources / totalResources) * 100)
                : 0;
            const isComplete = progress?.status === "COMPLETED";
            const TypeIcon = getTypeIcon(pkg.type);

            return (
              <Link
                key={purchase.id}
                href={`/dashboard/packages/${pkg.id}`}
                className="group rounded-xl border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <TypeIcon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex items-center gap-2">
                    {isComplete && (
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                        <Check className="mr-1 h-3 w-3" />
                        Done
                      </Badge>
                    )}
                    <Badge variant="outline" className="text-xs">
                      {typeLabels[pkg.type] || pkg.type}
                    </Badge>
                  </div>
                </div>

                <h3 className="mt-3 font-semibold text-foreground group-hover:text-primary">
                  {pkg.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                  {pkg.description}
                </p>

                {/* Progress bar */}
                {totalResources > 0 && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        {completedResources}/{totalResources} resources
                      </span>
                      <span>{progressPercent}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full rounded-full bg-muted">
                      <div
                        className="h-1.5 rounded-full bg-primary transition-all"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="mt-3 flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  {isComplete ? "Review" : "Continue"}{" "}
                  <ArrowRight className="h-3 w-3" />
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl border bg-card p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
            <Package className="h-7 w-7 text-primary" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-foreground">
            No packages purchased yet
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Once you purchase or claim a package, it will appear here with your
            progress.
          </p>
          <Button className="mt-4" asChild>
            <Link href="/packages">Browse Packages</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
