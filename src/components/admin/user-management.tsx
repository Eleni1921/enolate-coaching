"use client";

import { useState } from "react";
import {
  Users,
  Shield,
  ShieldOff,
  Loader2,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface UserInfo {
  id: string;
  name: string | null;
  email: string;
  role: string;
  createdAt: string;
  purchaseCount: number;
  totalSpent: number;
  bookingCount: number;
  emailCount: number;
}

export function UserManagement({ users: initialUsers }: { users: UserInfo[] }) {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const filtered = users.filter(
    (u) =>
      (u.name?.toLowerCase() || "").includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  async function toggleRole(userId: string, currentRole: string) {
    const newRole = currentRole === "ADMIN" ? "USER" : "ADMIN";
    setTogglingId(userId);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, role: newRole }),
      });
      if (res.ok) {
        setUsers((prev) =>
          prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
        );
      }
    } catch {
      // silently fail
    } finally {
      setTogglingId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">User Management</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {users.length} registered user{users.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-md border border-input bg-background py-2 pl-9 pr-3 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:w-64"
          />
        </div>
      </div>

      <div className="rounded-xl border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left">
                <th className="px-6 py-3 font-medium text-muted-foreground">User</th>
                <th className="px-6 py-3 font-medium text-muted-foreground">Role</th>
                <th className="px-6 py-3 font-medium text-muted-foreground">Packages</th>
                <th className="px-6 py-3 font-medium text-muted-foreground">Spent</th>
                <th className="px-6 py-3 font-medium text-muted-foreground">Bookings</th>
                <th className="px-6 py-3 font-medium text-muted-foreground">Joined</th>
                <th className="px-6 py-3 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr key={user.id} className="border-b last:border-0">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                        {(user.name || user.email)[0].toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {user.name || "No name"}
                        </p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={user.role === "ADMIN" ? "default" : "outline"}
                      className="text-xs"
                    >
                      {user.role === "ADMIN" ? (
                        <>
                          <Shield className="mr-1 h-3 w-3" />
                          Admin
                        </>
                      ) : (
                        "User"
                      )}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-foreground">
                    {user.purchaseCount}
                  </td>
                  <td className="px-6 py-4 text-foreground">
                    ${user.totalSpent.toFixed(0)}
                  </td>
                  <td className="px-6 py-4 text-foreground">
                    {user.bookingCount}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">
                    {new Date(user.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-6 py-4">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toggleRole(user.id, user.role)}
                      disabled={togglingId === user.id}
                      title={
                        user.role === "ADMIN"
                          ? "Remove admin role"
                          : "Make admin"
                      }
                    >
                      {togglingId === user.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : user.role === "ADMIN" ? (
                        <ShieldOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Shield className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="p-8 text-center">
            <Users className="mx-auto h-8 w-8 text-muted-foreground" />
            <p className="mt-3 text-sm text-muted-foreground">
              No users match your search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
