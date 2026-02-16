import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";

const typeLabels: Record<string, string> = {
  FREE_RESOURCE: "Free Resource",
  COURSE: "Course",
  ONE_ON_ONE: "1-on-1 Coaching",
  GROUP_WORKSHOP: "Group Workshop",
};

export default async function AdminPackagesPage() {
  const packages = await prisma.package.findMany({
    include: {
      _count: { select: { resources: true, purchases: true } },
    },
    orderBy: { order: "asc" },
  });

  // Revenue per package
  const revenueByPackage = await prisma.purchase.groupBy({
    by: ["packageId"],
    _sum: { amount: true },
    where: { status: "COMPLETED" },
  });

  const revenueMap = new Map(
    revenueByPackage.map((r) => [r.packageId, r._sum.amount || 0])
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Manage Packages</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {packages.length} package{packages.length !== 1 ? "s" : ""} configured
        </p>
      </div>

      <div className="rounded-xl border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left">
                <th className="px-6 py-3 font-medium text-muted-foreground">
                  Package
                </th>
                <th className="px-6 py-3 font-medium text-muted-foreground">
                  Type
                </th>
                <th className="px-6 py-3 font-medium text-muted-foreground">
                  Price
                </th>
                <th className="px-6 py-3 font-medium text-muted-foreground">
                  Resources
                </th>
                <th className="px-6 py-3 font-medium text-muted-foreground">
                  Purchases
                </th>
                <th className="px-6 py-3 font-medium text-muted-foreground">
                  Revenue
                </th>
                <th className="px-6 py-3 font-medium text-muted-foreground">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {packages.map((pkg) => (
                <tr key={pkg.id} className="border-b last:border-0">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-foreground">{pkg.title}</p>
                      <p className="text-xs text-muted-foreground">
                        /{pkg.slug}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="outline" className="text-xs">
                      {typeLabels[pkg.type] || pkg.type}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-foreground">
                    {pkg.price === 0 ? "Free" : `$${pkg.price}`}
                  </td>
                  <td className="px-6 py-4 text-foreground">
                    {pkg._count.resources}
                  </td>
                  <td className="px-6 py-4 text-foreground">
                    {pkg._count.purchases}
                  </td>
                  <td className="px-6 py-4 font-medium text-foreground">
                    ${(revenueMap.get(pkg.id) || 0).toFixed(0)}
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={pkg.isActive ? "secondary" : "outline"}
                      className={`text-xs ${
                        pkg.isActive
                          ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                          : ""
                      }`}
                    >
                      {pkg.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
