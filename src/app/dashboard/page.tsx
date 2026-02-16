import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import {
  Package,
  Calendar,
  TrendingUp,
  BookOpen,
  ArrowRight,
  FileText,
  Video,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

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

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const userId = session.user.id;

  // Fetch user's purchases with package info
  const purchases = await prisma.purchase.findMany({
    where: { userId, status: "COMPLETED" },
    include: {
      package: {
        include: { resources: { select: { id: true } } },
      },
    },
    orderBy: { purchasedAt: "desc" },
  });

  // Fetch progress records
  const progressRecords = await prisma.userProgress.findMany({
    where: { userId },
  });

  const progressMap = new Map(
    progressRecords.map((p) => [p.packageId, p])
  );

  // Calculate stats
  const totalPackages = purchases.length;
  const completedCount = progressRecords.filter(
    (p) => p.status === "COMPLETED"
  ).length;
  const inProgressCount = progressRecords.filter(
    (p) => p.status === "IN_PROGRESS"
  ).length;

  const stats = [
    { label: "My Packages", value: String(totalPackages), icon: Package },
    { label: "Completed", value: String(completedCount), icon: TrendingUp },
    { label: "In Progress", value: String(inProgressCount), icon: BookOpen },
    { label: "Upcoming Sessions", value: "0", icon: Calendar },
  ];

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Welcome back, {session.user.name?.split(" ")[0] || "there"}!
        </h1>
        <p className="mt-1 text-muted-foreground">
          Here&apos;s an overview of your learning journey.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border bg-card p-5 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Purchased packages or empty state */}
      {purchases.length > 0 ? (
        <div>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              Recent Packages
            </h2>
            <Link
              href="/dashboard/packages"
              className="text-sm font-medium text-primary hover:underline"
            >
              View all →
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {purchases.slice(0, 3).map((purchase) => {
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
                    <Badge variant="outline" className="text-xs">
                      {typeLabels[pkg.type] || pkg.type}
                    </Badge>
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
                    Continue <ArrowRight className="h-3 w-3" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="rounded-xl border bg-card p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
            <Package className="h-7 w-7 text-primary" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-foreground">
            No packages yet
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Browse our packages and start your content creation journey today.
          </p>
          <a
            href="/packages"
            className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:underline"
          >
            Explore Packages →
          </a>
        </div>
      )}
    </div>
  );
}
