import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// Book a session slot
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { sessionSlotId, notes } = await request.json();
  if (!sessionSlotId) {
    return NextResponse.json({ error: "sessionSlotId is required" }, { status: 400 });
  }

  const slot = await prisma.sessionSlot.findUnique({
    where: { id: sessionSlotId },
    include: { bookings: { where: { status: "CONFIRMED" } } },
  });

  if (!slot || !slot.isActive) {
    return NextResponse.json({ error: "Session not found or not available" }, { status: 404 });
  }

  if (slot.dateTime < new Date()) {
    return NextResponse.json({ error: "This session has already passed" }, { status: 400 });
  }

  if (slot.bookings.length >= slot.capacity) {
    return NextResponse.json({ error: "This session is fully booked" }, { status: 400 });
  }

  // Check if already booked
  const existing = await prisma.booking.findUnique({
    where: { userId_sessionSlotId: { userId: session.user.id, sessionSlotId } },
  });

  if (existing?.status === "CONFIRMED") {
    return NextResponse.json({ error: "You already booked this session" }, { status: 400 });
  }

  const booking = await prisma.booking.upsert({
    where: { userId_sessionSlotId: { userId: session.user.id, sessionSlotId } },
    create: {
      userId: session.user.id,
      sessionSlotId,
      status: "CONFIRMED",
      notes: notes || null,
    },
    update: {
      status: "CONFIRMED",
      notes: notes || null,
    },
  });

  return NextResponse.json({ booking }, { status: 201 });
}

// Cancel a booking
export async function DELETE(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const bookingId = searchParams.get("id");

  if (!bookingId) {
    return NextResponse.json({ error: "Booking ID is required" }, { status: 400 });
  }

  const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
  if (!booking || booking.userId !== session.user.id) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 });
  }

  await prisma.booking.update({
    where: { id: bookingId },
    data: { status: "CANCELLED" },
  });

  return NextResponse.json({ message: "Booking cancelled" });
}
