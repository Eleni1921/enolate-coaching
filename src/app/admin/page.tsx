import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Users, Package, DollarSign, Mail, Calendar, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default async function AdminOverviewPage() {
  // Real stats from DB
  const [totalUsers, activePackages, totalRevenue, emailsSent, totalBookings] =
    await Promise.all([
      prisma.user.count(),
      prisma.package.count({ where: { isActive: true } }),
      prisma.purchase.aggregate({
        _sum: { amount: true },
        where: { status: "COMPLETED" },
      }),
      prisma.emailLog.count({ where: { status: "SENT" } }),
      prisma.booking.count({ where: { status: "CONFIRMED" } }),
    ]);

  const revenue = totalRevenue._sum.amount || 0;

  const stats = [
    { label: "Total Users", value: String(totalUsers), icon: Users, href: "/admin/users" },
    { label: "Active Packages", value: String(activePackages), icon: Package, href: "/admin/packages" },
    { label: "Total Revenue", value: `$${revenue.toFixed(0)}`, icon: DollarSign, href: "/admin/packages" },
    { label: "Emails Sent", value: String(emailsSent), icon: Mail, href: "/admin/emails" },
  ];

  // Recent purchases
  const recentPurchases = await prisma.purchase.findMany({
    where: { status: "COMPLETED" },
    include: {
      user: { select: { name: true, email: true } },
      package: { select: { title: true } },
    },
    orderBy: { purchasedAt: "desc" },
    take: 5,
  });

  // Recent users
  const recentUsers = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });

  // Upcoming sessions
  const upcomingSessions = await prisma.sessionSlot.findMany({
    where: { isActive: true, dateTime: { gt: new Date() } },
    include: { _count: { select: { bookings: true } } },
    orderBy: { dateTime: "asc" },
    take: 4,
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Admin Overview</h1>
        <p className="mt-1 text-muted-foreground">
          Monitor your platform at a glance.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-xl border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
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
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Purchases */}
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">
              Recent Purchases
            </h3>
            <Link
              href="/admin/packages"
              className="text-xs font-medium text-primary hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {recentPurchases.length > 0 ? (
              recentPurchases.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between text-sm"
                >
                  <div>
                    <p className="font-medium text-foreground">
                      {p.user.name || p.user.email}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {p.package.title}
                    </p>
                  </div>
                  <span className="font-semibold text-foreground">
                    {p.amount === 0 ? "Free" : `$${p.amount}`}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                No purchases yet.
              </p>
            )}
          </div>
        </div>

        {/* Recent Sign-ups */}
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">
              Recent Sign-ups
            </h3>
            <Link
              href="/admin/users"
              className="text-xs font-medium text-primary hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {recentUsers.map((u) => (
              <div
                key={u.id}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                    {(u.name || u.email)[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      {u.name || "No name"}
                    </p>
                    <p className="text-xs text-muted-foreground">{u.email}</p>
                  </div>
                </div>
                {u.role === "ADMIN" && (
                  <Badge variant="default" className="text-xs">
                    Admin
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming Sessions */}
      <div className="rounded-xl border bg-card p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">
            Upcoming Sessions
          </h3>
          <span className="text-xs text-muted-foreground">
            {totalBookings} total booking{totalBookings !== 1 ? "s" : ""}
          </span>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {upcomingSessions.map((slot) => (
            <div
              key={slot.id}
              className="flex items-start gap-3 rounded-lg border p-3"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Calendar className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">
                  {slot.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {slot.dateTime.toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}{" "}
                  at{" "}
                  {slot.dateTime.toLocaleTimeString("en-US", {
                    hour: "numeric",
                    minute: "2-digit",
                  })}
                </p>
                <p className="text-xs text-muted-foreground">
                  {slot._count.bookings}/{slot.capacity} booked
                </p>
              </div>
            </div>
          ))}
          {upcomingSessions.length === 0 && (
            <p className="col-span-full text-sm text-muted-foreground">
              No upcoming sessions scheduled.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
