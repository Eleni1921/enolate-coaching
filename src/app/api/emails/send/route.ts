import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { sendMarketingEmail } from "@/lib/send-email";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { userId, subject, body, ctaText, ctaUrl } = await request.json();

  if (!userId || !subject || !body) {
    return NextResponse.json(
      { error: "userId, subject, and body are required" },
      { status: 400 }
    );
  }

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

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
    return NextResponse.json({ message: "Email sent successfully" });
  } else {
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
