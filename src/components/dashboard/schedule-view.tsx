"use client";

import { useState } from "react";
import {
  Calendar,
  Clock,
  Users,
  Video,
  ExternalLink,
  Loader2,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface SlotInfo {
  id: string;
  title: string;
  description: string | null;
  type: string;
  dateTime: string;
  duration: number;
  capacity: number;
  bookedCount: number;
  isBookedByMe: boolean;
  myBookingId: string | null;
  meetingLink: string | null;
}

interface MyBooking {
  id: string;
  sessionTitle: string;
  dateTime: string;
  duration: number;
  type: string;
  meetingLink: string | null;
  isPast: boolean;
}

interface ScheduleViewProps {
  slots: SlotInfo[];
  myBookings: MyBooking[];
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function ScheduleView({ slots, myBookings }: ScheduleViewProps) {
  const [bookingSlotId, setBookingSlotId] = useState<string | null>(null);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [localSlots, setLocalSlots] = useState(slots);
  const [localBookings, setLocalBookings] = useState(myBookings);

  const upcomingBookings = localBookings.filter((b) => !b.isPast);
  const pastBookings = localBookings.filter((b) => b.isPast);

  async function handleBook(slotId: string) {
    setBookingSlotId(slotId);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionSlotId: slotId }),
      });
      if (res.ok) {
        const data = await res.json();
        setLocalSlots((prev) =>
          prev.map((s) =>
            s.id === slotId
              ? { ...s, isBookedByMe: true, myBookingId: data.booking.id, bookedCount: s.bookedCount + 1 }
              : s
          )
        );
        const slot = localSlots.find((s) => s.id === slotId)!;
        setLocalBookings((prev) => [
          ...prev,
          {
            id: data.booking.id,
            sessionTitle: slot.title,
            dateTime: slot.dateTime,
            duration: slot.duration,
            type: slot.type,
            meetingLink: slot.meetingLink,
            isPast: false,
          },
        ]);
      }
    } catch {
      // handle error silently
    } finally {
      setBookingSlotId(null);
    }
  }

  async function handleCancel(bookingId: string, slotId?: string) {
    setCancellingId(bookingId);
    try {
      const res = await fetch(`/api/bookings?id=${bookingId}`, { method: "DELETE" });
      if (res.ok) {
        setLocalBookings((prev) => prev.filter((b) => b.id !== bookingId));
        if (slotId) {
          setLocalSlots((prev) =>
            prev.map((s) =>
              s.id === slotId
                ? { ...s, isBookedByMe: false, myBookingId: null, bookedCount: s.bookedCount - 1 }
                : s
            )
          );
        }
      }
    } catch {
      // handle error silently
    } finally {
      setCancellingId(null);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Schedule</h1>
        <p className="mt-1 text-muted-foreground">
          Book coaching sessions and workshops, or manage your upcoming bookings.
        </p>
      </div>

      {/* My upcoming bookings */}
      {upcomingBookings.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            My Upcoming Sessions
          </h2>
          <div className="mt-3 space-y-3">
            {upcomingBookings.map((booking) => (
              <div
                key={booking.id}
                className="flex flex-col gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    {booking.type === "GROUP_WORKSHOP" ? (
                      <Users className="h-5 w-5 text-primary" />
                    ) : (
                      <Video className="h-5 w-5 text-primary" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">
                      {booking.sessionTitle}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDate(booking.dateTime)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {formatTime(booking.dateTime)} ({booking.duration} min)
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {booking.meetingLink && (
                    <Button size="sm" asChild>
                      <a href={booking.meetingLink} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                        Join Meeting
                      </a>
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-red-600 hover:text-red-700 dark:text-red-400"
                    onClick={() => handleCancel(booking.id)}
                    disabled={cancellingId === booking.id}
                  >
                    {cancellingId === booking.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      "Cancel"
                    )}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Past sessions */}
      {pastBookings.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-muted-foreground">
            Past Sessions
          </h2>
          <div className="mt-3 space-y-2">
            {pastBookings.map((booking) => (
              <div
                key={booking.id}
                className="flex items-center gap-3 rounded-lg border bg-muted/30 p-3 opacity-60"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-green-600 dark:text-green-400" />
                <span className="text-sm text-foreground">{booking.sessionTitle}</span>
                <span className="text-xs text-muted-foreground">
                  {formatDate(booking.dateTime)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <Separator />

      {/* Available sessions to book */}
      <div>
        <h2 className="text-lg font-semibold text-foreground">
          Available Sessions
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Browse and book upcoming coaching sessions and workshops.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {localSlots.map((slot) => {
            const spotsLeft = slot.capacity - slot.bookedCount;
            const isFull = spotsLeft <= 0;

            return (
              <div
                key={slot.id}
                className="rounded-xl border bg-card p-5 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <Badge
                    variant="outline"
                    className="text-xs"
                  >
                    {slot.type === "ONE_ON_ONE" ? "1-on-1" : "Group Workshop"}
                  </Badge>
                  {slot.isBookedByMe && (
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                      Booked
                    </Badge>
                  )}
                  {!slot.isBookedByMe && isFull && (
                    <Badge variant="secondary">Full</Badge>
                  )}
                </div>

                <h3 className="mt-3 font-semibold text-foreground">
                  {slot.title}
                </h3>
                {slot.description && (
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {slot.description}
                  </p>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(slot.dateTime)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {formatTime(slot.dateTime)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {slot.duration} min
                  </span>
                  {slot.type === "GROUP_WORKSHOP" && (
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      {spotsLeft} spot{spotsLeft !== 1 ? "s" : ""} left
                    </span>
                  )}
                </div>

                <div className="mt-4">
                  {slot.isBookedByMe ? (
                    <div className="flex items-center gap-2">
                      {slot.meetingLink && (
                        <Button size="sm" asChild>
                          <a href={slot.meetingLink} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                            Join
                          </a>
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600 hover:text-red-700 dark:text-red-400"
                        onClick={() => handleCancel(slot.myBookingId!, slot.id)}
                        disabled={cancellingId === slot.myBookingId}
                      >
                        {cancellingId === slot.myBookingId ? (
                          <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <XCircle className="mr-1 h-3.5 w-3.5" />
                        )}
                        Cancel
                      </Button>
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      disabled={isFull || bookingSlotId === slot.id}
                      onClick={() => handleBook(slot.id)}
                    >
                      {bookingSlotId === slot.id ? (
                        <>
                          <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                          Booking...
                        </>
                      ) : isFull ? (
                        "Fully Booked"
                      ) : (
                        "Book This Session"
                      )}
                    </Button>
                  )}
                </div>
              </div>
            );
          })}

          {localSlots.length === 0 && (
            <div className="col-span-full rounded-xl border bg-card p-8 text-center">
              <Calendar className="mx-auto h-8 w-8 text-muted-foreground" />
              <p className="mt-3 text-sm text-muted-foreground">
                No sessions available right now. Check back soon!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
