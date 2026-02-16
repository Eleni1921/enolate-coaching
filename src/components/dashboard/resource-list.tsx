"use client";

import { useState, useTransition } from "react";
import {
  Download,
  File,
  FileText,
  BookOpen,
  Link as LinkIcon,
  CheckCircle2,
  Circle,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface ResourceItem {
  id: string;
  title: string;
  description: string | null;
  type: string;
  fileName: string | null;
  fileSize: number | null;
  fileSizeFormatted: string;
}

interface ResourceListProps {
  packageId: string;
  resources: ResourceItem[];
  completedResourceIds: string[];
}

function getResourceIcon(type: string) {
  switch (type) {
    case "PDF":
      return FileText;
    case "GUIDE":
      return BookOpen;
    case "TEMPLATE":
      return File;
    case "LINK":
      return LinkIcon;
    default:
      return File;
  }
}

export function ResourceList({
  packageId,
  resources,
  completedResourceIds: initialCompleted,
}: ResourceListProps) {
  const [completed, setCompleted] = useState<string[]>(initialCompleted);
  const [isPending, startTransition] = useTransition();
  const [togglingId, setTogglingId] = useState<string | null>(null);

  async function toggleResource(resourceId: string) {
    setTogglingId(resourceId);
    const isCompleting = !completed.includes(resourceId);
    const newCompleted = isCompleting
      ? [...completed, resourceId]
      : completed.filter((id) => id !== resourceId);

    // Optimistic update
    setCompleted(newCompleted);

    startTransition(async () => {
      try {
        const res = await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            packageId,
            resourceId,
            completed: isCompleting,
          }),
        });

        if (!res.ok) {
          // Revert on error
          setCompleted(isCompleting
            ? completed.filter((id) => id !== resourceId)
            : [...completed, resourceId]
          );
        }
      } catch {
        // Revert on error
        setCompleted(isCompleting
          ? completed.filter((id) => id !== resourceId)
          : [...completed, resourceId]
        );
      } finally {
        setTogglingId(null);
      }
    });
  }

  return (
    <div className="space-y-3">
      {resources.map((resource) => {
        const isCompleted = completed.includes(resource.id);
        const isToggling = togglingId === resource.id;
        const Icon = getResourceIcon(resource.type);

        return (
          <div
            key={resource.id}
            className={`flex items-start gap-4 rounded-lg border p-4 transition-colors ${
              isCompleted
                ? "border-primary/20 bg-primary/5"
                : "bg-background hover:bg-muted/50"
            }`}
          >
            {/* Completion toggle */}
            <button
              onClick={() => toggleResource(resource.id)}
              disabled={isToggling}
              className="mt-0.5 shrink-0 text-muted-foreground transition-colors hover:text-primary disabled:opacity-50"
              title={isCompleted ? "Mark as incomplete" : "Mark as complete"}
            >
              {isToggling ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : isCompleted ? (
                <CheckCircle2 className="h-5 w-5 text-primary" />
              ) : (
                <Circle className="h-5 w-5" />
              )}
            </button>

            {/* Resource info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                <h3
                  className={`text-sm font-medium ${
                    isCompleted
                      ? "text-muted-foreground line-through"
                      : "text-foreground"
                  }`}
                >
                  {resource.title}
                </h3>
              </div>
              {resource.description && (
                <p className="mt-1 text-xs text-muted-foreground">
                  {resource.description}
                </p>
              )}
              {resource.fileName && (
                <p className="mt-1 text-xs text-muted-foreground/60">
                  {resource.fileName}
                  {resource.fileSizeFormatted && ` · ${resource.fileSizeFormatted}`}
                </p>
              )}
            </div>

            {/* Download button */}
            {resource.fileName && (
              <Button
                variant="ghost"
                size="sm"
                className="shrink-0"
                asChild
              >
                <a
                  href={`/api/resources/download/${resource.id}`}
                  title="Download"
                >
                  <Download className="h-4 w-4" />
                </a>
              </Button>
            )}
          </div>
        );
      })}
    </div>
  );
}
