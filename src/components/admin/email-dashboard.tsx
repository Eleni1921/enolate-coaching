"use client";

import { useState } from "react";
import {
  Mail,
  Send,
  Users,
  CheckCircle2,
  XCircle,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface EmailLog {
  id: string;
  type: string;
  subject: string;
  status: string;
  sentAt: string;
  userName: string;
  userEmail: string;
}

interface EmailDashboardProps {
  packages: { id: string; title: string }[];
  emailLogs: EmailLog[];
  stats: { totalSent: number; totalFailed: number; totalUsers: number };
}

const typeLabels: Record<string, string> = {
  WELCOME: "Welcome",
  PURCHASE_CONFIRMATION: "Purchase",
  RESOURCE_DELIVERY: "Delivery",
  MARKETING: "Marketing",
  REMINDER: "Reminder",
};

export function EmailDashboard({
  packages,
  emailLogs,
  stats,
}: EmailDashboardProps) {
  const [showCompose, setShowCompose] = useState(false);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Form state
  const [mode, setMode] = useState<"campaign" | "individual">("campaign");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [ctaText, setCtaText] = useState("");
  const [ctaUrl, setCtaUrl] = useState("");
  const [filter, setFilter] = useState("all");

  async function handleSend() {
    if (!subject.trim() || !body.trim()) {
      setResult({ type: "error", text: "Subject and body are required" });
      return;
    }

    setSending(true);
    setResult(null);

    try {
      const endpoint =
        mode === "campaign" ? "/api/emails/campaign" : "/api/emails/send";

      const payload: Record<string, string> = { subject, body };
      if (ctaText && ctaUrl) {
        payload.ctaText = ctaText;
        payload.ctaUrl = ctaUrl;
      }
      if (mode === "campaign") {
        payload.filter = filter === "all" ? "" : filter;
      }

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setResult({ type: "error", text: data.error || "Failed to send" });
      } else {
        setResult({
          type: "success",
          text: data.message || "Email sent successfully",
        });
        setSubject("");
        setBody("");
        setCtaText("");
        setCtaUrl("");
      }
    } catch {
      setResult({ type: "error", text: "Something went wrong" });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">
          Email Management
        </h1>
        <Button onClick={() => setShowCompose(!showCompose)}>
          <Mail className="mr-2 h-4 w-4" />
          {showCompose ? "Close Composer" : "Compose Email"}
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Send className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {stats.totalSent}
              </p>
              <p className="text-xs text-muted-foreground">Emails Sent</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 dark:bg-red-900/20">
              <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {stats.totalFailed}
              </p>
              <p className="text-xs text-muted-foreground">Failed</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {stats.totalUsers}
              </p>
              <p className="text-xs text-muted-foreground">Total Users</p>
            </div>
          </div>
        </div>
      </div>

      {/* Compose form */}
      {showCompose && (
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">
            Compose Email
          </h2>
          <Separator className="my-4" />

          <div className="space-y-4">
            {/* Mode toggle */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Send Type
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setMode("campaign")}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    mode === "campaign"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  Campaign (Bulk)
                </button>
                <button
                  onClick={() => setMode("individual")}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    mode === "individual"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  Individual
                </button>
              </div>
            </div>

            {/* Audience filter (campaign mode) */}
            {mode === "campaign" && (
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">
                  Audience
                </label>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="all">All Users</option>
                  <option value="users_only">Regular Users Only</option>
                  {packages.map((pkg) => (
                    <option key={pkg.id} value={`package:${pkg.id}`}>
                      Buyers of: {pkg.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Subject */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Subject
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Enter email subject..."
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Body */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Body
              </label>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write your email content... (Use line breaks for paragraphs)"
                rows={6}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* CTA (optional) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">
                  Button Text (optional)
                </label>
                <input
                  type="text"
                  value={ctaText}
                  onChange={(e) => setCtaText(e.target.value)}
                  placeholder="e.g. View Packages"
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">
                  Button URL (optional)
                </label>
                <input
                  type="url"
                  value={ctaUrl}
                  onChange={(e) => setCtaUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            {result && (
              <p
                className={`text-sm ${
                  result.type === "success"
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-600 dark:text-red-400"
                }`}
              >
                {result.text}
              </p>
            )}

            <Button onClick={handleSend} disabled={sending}>
              {sending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  {mode === "campaign" ? "Send Campaign" : "Send Email"}
                </>
              )}
            </Button>
          </div>
        </div>
      )}

      {/* Email log */}
      <div className="rounded-xl border bg-card shadow-sm">
        <div className="p-6 pb-0">
          <h2 className="text-lg font-semibold text-foreground">
            Email History
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Recent emails sent from the system
          </p>
        </div>
        <Separator className="my-4" />

        {emailLogs.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="px-6 py-3 font-medium text-muted-foreground">
                    Type
                  </th>
                  <th className="px-6 py-3 font-medium text-muted-foreground">
                    Subject
                  </th>
                  <th className="px-6 py-3 font-medium text-muted-foreground">
                    Recipient
                  </th>
                  <th className="px-6 py-3 font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="px-6 py-3 font-medium text-muted-foreground">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {emailLogs.map((log) => (
                  <tr key={log.id} className="border-b last:border-0">
                    <td className="px-6 py-3">
                      <Badge variant="outline" className="text-xs">
                        {typeLabels[log.type] || log.type}
                      </Badge>
                    </td>
                    <td className="max-w-[200px] truncate px-6 py-3 text-foreground">
                      {log.subject}
                    </td>
                    <td className="px-6 py-3">
                      <div>
                        <p className="text-foreground">{log.userName}</p>
                        <p className="text-xs text-muted-foreground">
                          {log.userEmail}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-3">
                      {log.status === "SENT" ? (
                        <span className="inline-flex items-center gap-1 text-green-600 dark:text-green-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Sent
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-red-600 dark:text-red-400">
                          <XCircle className="h-3.5 w-3.5" />
                          Failed
                        </span>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3 text-muted-foreground">
                      {new Date(log.sentAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Mail className="h-6 w-6 text-primary" />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              No emails sent yet. Emails will appear here as they are sent.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
