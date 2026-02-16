import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// Update user role (admin only)
export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { userId, role } = await request.json();

  if (!userId || !role || !["USER", "ADMIN"].includes(role)) {
    return NextResponse.json(
      { error: "userId and role (USER or ADMIN) are required" },
      { status: 400 }
    );
  }

  // Prevent removing own admin role
  if (userId === session.user.id && role !== "ADMIN") {
    return NextResponse.json(
      { error: "You cannot remove your own admin role" },
      { status: 400 }
    );
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: { role },
  });

  return NextResponse.json({ user: { id: user.id, role: user.role } });
}
