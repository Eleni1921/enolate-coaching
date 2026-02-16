import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { sendMarketingEmail } from "@/lib/send-email";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { subject, body, ctaText, ctaUrl, filter } = await request.json();

  if (!subject || !body) {
    return NextResponse.json(
      { error: "subject and body are required" },
      { status: 400 }
    );
  }

  // Build user query based on filter
  type UserWhere = {
    role?: string;
    purchases?: { some: { packageId: string; status: string } };
  };
  const where: UserWhere = {};

  if (filter === "users_only") {
    where.role = "USER";
  } else if (filter?.startsWith("package:")) {
    const packageId = filter.replace("package:", "");
    where.purchases = { some: { packageId, status: "COMPLETED" } };
  }

  const users = await prisma.user.findMany({
    where,
    select: { id: true, email: true, name: true },
  });

  let sentCount = 0;
  let failedCount = 0;

  // Send emails sequentially to respect rate limits
  for (const user of users) {
    const result = await sendMarketingEmail(
      user.id,
      user.email,
      user.name || "there",
      subject,
      body,
      ctaText,
      ctaUrl
    );

    if (result.success) {
      sentCount++;
    } else {
      failedCount++;
    }
  }

  return NextResponse.json({
    message: `Campaign sent: ${sentCount} delivered, ${failedCount} failed`,
    sentCount,
    failedCount,
    totalRecipients: users.length,
  });
}
