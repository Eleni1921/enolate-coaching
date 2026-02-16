import { prisma } from "@/lib/prisma";
import { EmailDashboard } from "@/components/admin/email-dashboard";

export default async function AdminEmailsPage() {
  // Fetch all packages for the filter dropdown
  const packages = await prisma.package.findMany({
    where: { isActive: true },
    select: { id: true, title: true },
    orderBy: { order: "asc" },
  });

  // Fetch recent email logs
  const emailLogs = await prisma.emailLog.findMany({
    include: { user: { select: { name: true, email: true } } },
    orderBy: { sentAt: "desc" },
    take: 50,
  });

  // Stats
  const totalSent = await prisma.emailLog.count({ where: { status: "SENT" } });
  const totalFailed = await prisma.emailLog.count({ where: { status: "FAILED" } });
  const totalUsers = await prisma.user.count();

  return (
    <EmailDashboard
      packages={packages}
      emailLogs={emailLogs.map((log) => ({
        id: log.id,
        type: log.type,
        subject: log.subject,
        status: log.status,
        sentAt: log.sentAt.toISOString(),
        userName: log.user.name || "Unknown",
        userEmail: log.user.email,
      }))}
      stats={{ totalSent, totalFailed, totalUsers }}
    />
  );
}
