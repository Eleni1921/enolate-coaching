"use client";

import { useState } from "react";
import {
  Calendar,
  Clock,
  Users,
  Video,
  Plus,
  Loader2,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface BookingInfo {
  id: string;
  userName: string;
  userEmail: string;
  notes: string | null;
}

interface SlotInfo {
  id: string;
  title: string;
  description: string | null;
  type: string;
  dateTime: string;
  duration: number;
  capacity: number;
  meetingLink: string | null;
  isActive: boolean;
  bookings: BookingInfo[];
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function AdminSchedule({ slots: initialSlots }: { slots: SlotInfo[] }) {
  const [slots, setSlots] = useState(initialSlots);
  const [showForm, setShowForm] = useState(false);
  const [creating, setCreating] = useState(false);
  const [deactivatingId, setDeactivatingId] = useState<string | null>(null);

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("ONE_ON_ONE");
  const [dateTime, setDateTime] = useState("");
  const [duration, setDuration] = useState("60");
  const [capacity, setCapacity] = useState("1");
  const [meetingLink, setMeetingLink] = useState("");

  const now = new Date();
  const upcoming = slots.filter((s) => s.isActive && new Date(s.dateTime) > now);
  const past = slots.filter((s) => !s.isActive || new Date(s.dateTime) <= now);

  async function handleCreate() {
    if (!title || !dateTime) return;
    setCreating(true);
    try {
      const res = await fetch("/api/admin/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          type,
          dateTime,
          duration: parseInt(duration),
          capacity: parseInt(capacity),
          meetingLink: meetingLink || undefined,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setSlots((prev) => [
          ...prev,
          { ...data.slot, dateTime: data.slot.dateTime, bookings: [] },
        ]);
        setTitle("");
        setDescription("");
        setDateTime("");
        setMeetingLink("");
        setShowForm(false);
      }
    } catch {
      // silently fail
    } finally {
      setCreating(false);
    }
  }

  async function handleDeactivate(slotId: string) {
    setDeactivatingId(slotId);
    try {
      const res = await fetch(`/api/admin/sessions?id=${slotId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setSlots((prev) =>
          prev.map((s) => (s.id === slotId ? { ...s, isActive: false } : s))
        );
      }
    } catch {
      // silently fail
    } finally {
      setDeactivatingId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Session Schedule
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {upcoming.length} upcoming session{upcoming.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="mr-2 h-4 w-4" />
          {showForm ? "Cancel" : "New Session"}
        </Button>
      </div>

      {/* Create form */}
      {showForm && (
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">
            Create New Session
          </h2>
          <Separator className="my-4" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. 1-on-1 Content Strategy Review"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                placeholder="What will this session cover?"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Type
              </label>
              <select
                value={type}
                onChange={(e) => {
                  setType(e.target.value);
                  setCapacity(e.target.value === "ONE_ON_ONE" ? "1" : "8");
                }}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="ONE_ON_ONE">1-on-1 Coaching</option>
                <option value="GROUP_WORKSHOP">Group Workshop</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Date & Time
              </label>
              <input
                type="datetime-local"
                value={dateTime}
                onChange={(e) => setDateTime(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Duration (minutes)
              </label>
              <input
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Capacity
              </label>
              <input
                type="number"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                min={1}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Meeting Link (optional)
              </label>
              <input
                type="url"
                value={meetingLink}
                onChange={(e) => setMeetingLink(e.target.value)}
                placeholder="https://meet.google.com/..."
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
          <div className="mt-4">
            <Button onClick={handleCreate} disabled={creating || !title || !dateTime}>
              {creating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Session"
              )}
            </Button>
          </div>
        </div>
      )}

      {/* Upcoming sessions */}
      <div className="space-y-4">
        {upcoming.map((slot) => (
          <div
            key={slot.id}
            className="rounded-xl border bg-card p-5 shadow-sm"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  {slot.type === "GROUP_WORKSHOP" ? (
                    <Users className="h-5 w-5 text-primary" />
                  ) : (
                    <Video className="h-5 w-5 text-primary" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">
                      {slot.title}
                    </h3>
                    <Badge variant="outline" className="text-xs">
                      {slot.type === "ONE_ON_ONE" ? "1-on-1" : "Group"}
                    </Badge>
                  </div>
                  {slot.description && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {slot.description}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(slot.dateTime)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatTime(slot.dateTime)} ({slot.duration} min)
                    </span>
                    <span>
                      {slot.bookings.length}/{slot.capacity} booked
                    </span>
                  </div>
                </div>
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="shrink-0 text-red-600 hover:text-red-700 dark:text-red-400"
                onClick={() => handleDeactivate(slot.id)}
                disabled={deactivatingId === slot.id}
              >
                {deactivatingId === slot.id ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
              </Button>
            </div>

            {/* Bookings */}
            {slot.bookings.length > 0 && (
              <div className="mt-4 rounded-lg border bg-muted/30 p-3">
                <p className="text-xs font-medium text-muted-foreground">
                  Booked by:
                </p>
                <div className="mt-2 space-y-2">
                  {slot.bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="flex items-center gap-2 text-sm"
                    >
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-semibold text-primary">
                        {booking.userName[0].toUpperCase()}
                      </div>
                      <span className="text-foreground">{booking.userName}</span>
                      <span className="text-xs text-muted-foreground">
                        ({booking.userEmail})
                      </span>
                      {booking.notes && (
                        <span className="text-xs text-muted-foreground italic">
                          — &ldquo;{booking.notes}&rdquo;
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Past sessions */}
      {past.length > 0 && (
        <>
          <Separator />
          <div>
            <h2 className="text-lg font-semibold text-muted-foreground">
              Past / Inactive Sessions
            </h2>
            <div className="mt-3 space-y-2">
              {past.map((slot) => (
                <div
                  key={slot.id}
                  className="flex items-center justify-between rounded-lg border bg-muted/30 p-3 opacity-60"
                >
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-foreground">{slot.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(slot.dateTime)} · {slot.bookings.length} attended
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Ended
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
