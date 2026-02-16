import { prisma } from "@/lib/prisma";
import { UserManagement } from "@/components/admin/user-management";

export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({
    include: {
      purchases: { select: { id: true, status: true, amount: true } },
      _count: { select: { bookings: true, emailLogs: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <UserManagement
      users={users.map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        createdAt: u.createdAt.toISOString(),
        purchaseCount: u.purchases.filter((p) => p.status === "COMPLETED").length,
        totalSpent: u.purchases
          .filter((p) => p.status === "COMPLETED")
          .reduce((sum, p) => sum + p.amount, 0),
        bookingCount: u._count.bookings,
        emailCount: u._count.emailLogs,
      }))}
    />
  );
}
