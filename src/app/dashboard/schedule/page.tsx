import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { ScheduleView } from "@/components/dashboard/schedule-view";

export default async function SchedulePage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const userId = session.user.id;
  const now = new Date();

  // Fetch available upcoming sessions
  const availableSlots = await prisma.sessionSlot.findMany({
    where: { isActive: true, dateTime: { gt: now } },
    include: {
      bookings: { where: { status: "CONFIRMED" }, select: { id: true, userId: true } },
    },
    orderBy: { dateTime: "asc" },
  });

  // Fetch user's bookings
  const myBookings = await prisma.booking.findMany({
    where: { userId, status: "CONFIRMED" },
    include: { sessionSlot: true },
    orderBy: { sessionSlot: { dateTime: "asc" } },
  });

  return (
    <ScheduleView
      slots={availableSlots.map((slot) => ({
        id: slot.id,
        title: slot.title,
        description: slot.description,
        type: slot.type,
        dateTime: slot.dateTime.toISOString(),
        duration: slot.duration,
        capacity: slot.capacity,
        bookedCount: slot.bookings.length,
        isBookedByMe: slot.bookings.some((b) => b.userId === userId),
        myBookingId: slot.bookings.find((b) => b.userId === userId)?.id || null,
        meetingLink: slot.bookings.some((b) => b.userId === userId) ? slot.meetingLink : null,
      }))}
      myBookings={myBookings.map((b) => ({
        id: b.id,
        sessionTitle: b.sessionSlot.title,
        dateTime: b.sessionSlot.dateTime.toISOString(),
        duration: b.sessionSlot.duration,
        type: b.sessionSlot.type,
        meetingLink: b.sessionSlot.meetingLink,
        isPast: b.sessionSlot.dateTime < now,
      }))}
    />
  );
}
