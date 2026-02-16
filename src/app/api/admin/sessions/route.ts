import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// Create a session slot (admin only)
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { title, description, type, dateTime, duration, capacity, meetingLink } =
    await request.json();

  if (!title || !type || !dateTime) {
    return NextResponse.json(
      { error: "title, type, and dateTime are required" },
      { status: 400 }
    );
  }

  const slot = await prisma.sessionSlot.create({
    data: {
      title,
      description: description || null,
      type,
      dateTime: new Date(dateTime),
      duration: duration || 60,
      capacity: capacity || (type === "ONE_ON_ONE" ? 1 : 8),
      meetingLink: meetingLink || null,
      isActive: true,
    },
  });

  return NextResponse.json({ slot }, { status: 201 });
}

// Delete / deactivate a session slot (admin only)
export async function DELETE(request: Request) {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const slotId = searchParams.get("id");

  if (!slotId) {
    return NextResponse.json({ error: "Slot ID is required" }, { status: 400 });
  }

  await prisma.sessionSlot.update({
    where: { id: slotId },
    data: { isActive: false },
  });

  return NextResponse.json({ message: "Session deactivated" });
}
