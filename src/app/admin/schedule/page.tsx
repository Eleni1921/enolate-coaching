import { prisma } from "@/lib/prisma";
import { AdminSchedule } from "@/components/admin/admin-schedule";

export default async function AdminSchedulePage() {
  const slots = await prisma.sessionSlot.findMany({
    include: {
      bookings: {
        where: { status: "CONFIRMED" },
        include: { user: { select: { name: true, email: true } } },
      },
    },
    orderBy: { dateTime: "asc" },
  });

  return (
    <AdminSchedule
      slots={slots.map((slot) => ({
        id: slot.id,
        title: slot.title,
        description: slot.description,
        type: slot.type,
        dateTime: slot.dateTime.toISOString(),
        duration: slot.duration,
        capacity: slot.capacity,
        meetingLink: slot.meetingLink,
        isActive: slot.isActive,
        bookings: slot.bookings.map((b) => ({
          id: b.id,
          userName: b.user.name || "Unknown",
          userEmail: b.user.email,
          notes: b.notes,
        })),
      }))}
    />
  );
}
