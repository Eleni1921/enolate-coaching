import { prisma } from "@/lib/prisma";
import { ResourceManager } from "@/components/admin/resource-manager";

export default async function AdminResourcesPage() {
  const packages = await prisma.package.findMany({
    include: {
      resources: { orderBy: { order: "asc" } },
    },
    orderBy: { order: "asc" },
  });

  return (
    <ResourceManager
      packages={packages.map((pkg) => ({
        id: pkg.id,
        title: pkg.title,
        type: pkg.type,
        price: pkg.price,
        resources: pkg.resources.map((r) => ({
          id: r.id,
          title: r.title,
          description: r.description,
          type: r.type,
          fileName: r.fileName,
          fileSize: r.fileSize,
        })),
      }))}
    />
  );
}
