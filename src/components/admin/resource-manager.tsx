"use client";

import { useState } from "react";
import {
  FileText,
  File,
  BookOpen,
  Link as LinkIcon,
  Plus,
  Trash2,
  Loader2,
  FolderPlus,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface ResourceInfo {
  id: string;
  title: string;
  description: string | null;
  type: string;
  fileName: string | null;
  fileSize: number | null;
}

interface PackageInfo {
  id: string;
  title: string;
  type: string;
  price: number;
  resources: ResourceInfo[];
}

function formatFileSize(bytes: number | null): string {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function ResourceIcon({ type }: { type: string }) {
  switch (type) {
    case "PDF":
      return <FileText className="h-4 w-4 text-red-500" />;
    case "GUIDE":
      return <BookOpen className="h-4 w-4 text-blue-500" />;
    case "LINK":
      return <LinkIcon className="h-4 w-4 text-green-500" />;
    default:
      return <File className="h-4 w-4 text-muted-foreground" />;
  }
}

const typeLabels: Record<string, string> = {
  FREE_RESOURCE: "Free Resource",
  COURSE: "Course",
  ONE_ON_ONE: "1-on-1 Coaching",
  GROUP_WORKSHOP: "Group Workshop",
};

export function ResourceManager({
  packages: initialPackages,
}: {
  packages: PackageInfo[];
}) {
  const [packages, setPackages] = useState(initialPackages);
  const [showNewGroup, setShowNewGroup] = useState(false);
  const [addingToPackageId, setAddingToPackageId] = useState<string | null>(null);
  const [expandedPackages, setExpandedPackages] = useState<Set<string>>(
    new Set(initialPackages.map((p) => p.id))
  );

  // New group form
  const [groupTitle, setGroupTitle] = useState("");
  const [groupType, setGroupType] = useState("FREE_RESOURCE");
  const [groupPrice, setGroupPrice] = useState("0");
  const [groupDesc, setGroupDesc] = useState("");
  const [creatingGroup, setCreatingGroup] = useState(false);

  // New resource form
  const [resTitle, setResTitle] = useState("");
  const [resDesc, setResDesc] = useState("");
  const [resType, setResType] = useState("PDF");
  const [resFileName, setResFileName] = useState("");
  const [creatingRes, setCreatingRes] = useState(false);

  const [deletingId, setDeletingId] = useState<string | null>(null);

  const totalResources = packages.reduce((sum, p) => sum + p.resources.length, 0);

  function toggleExpand(pkgId: string) {
    setExpandedPackages((prev) => {
      const next = new Set(prev);
      if (next.has(pkgId)) next.delete(pkgId);
      else next.add(pkgId);
      return next;
    });
  }

  async function handleCreateGroup() {
    if (!groupTitle.trim()) return;
    setCreatingGroup(true);
    try {
      const res = await fetch("/api/admin/packages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: groupTitle,
          description: groupDesc || groupTitle,
          type: groupType,
          price: groupPrice,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setPackages((prev) => [
          ...prev,
          { ...data.package, resources: [] },
        ]);
        setExpandedPackages((prev) => new Set([...prev, data.package.id]));
        setGroupTitle("");
        setGroupDesc("");
        setGroupPrice("0");
        setShowNewGroup(false);
      }
    } catch {
      // silently fail
    } finally {
      setCreatingGroup(false);
    }
  }

  async function handleAddResource(packageId: string) {
    if (!resTitle.trim()) return;
    setCreatingRes(true);
    try {
      const res = await fetch("/api/admin/resources", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageId,
          title: resTitle,
          description: resDesc || null,
          type: resType,
          fileName: resFileName || null,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setPackages((prev) =>
          prev.map((p) =>
            p.id === packageId
              ? { ...p, resources: [...p.resources, data.resource] }
              : p
          )
        );
        setResTitle("");
        setResDesc("");
        setResFileName("");
        setAddingToPackageId(null);
      }
    } catch {
      // silently fail
    } finally {
      setCreatingRes(false);
    }
  }

  async function handleDeleteResource(resourceId: string, packageId: string) {
    setDeletingId(resourceId);
    try {
      const res = await fetch(`/api/admin/resources?id=${resourceId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setPackages((prev) =>
          prev.map((p) =>
            p.id === packageId
              ? { ...p, resources: p.resources.filter((r) => r.id !== resourceId) }
              : p
          )
        );
      }
    } catch {
      // silently fail
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Manage Resources
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {totalResources} resource{totalResources !== 1 ? "s" : ""} across{" "}
            {packages.length} package{packages.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button onClick={() => setShowNewGroup(!showNewGroup)}>
          <FolderPlus className="mr-2 h-4 w-4" />
          {showNewGroup ? "Cancel" : "New Resource Group"}
        </Button>
      </div>

      {/* New resource group form */}
      {showNewGroup && (
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">
            Create Resource Group (Package)
          </h2>
          <Separator className="my-4" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Title
              </label>
              <input
                type="text"
                value={groupTitle}
                onChange={(e) => setGroupTitle(e.target.value)}
                placeholder="e.g. Advanced Content Strategy Bundle"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Description
              </label>
              <textarea
                value={groupDesc}
                onChange={(e) => setGroupDesc(e.target.value)}
                rows={2}
                placeholder="Brief description of this resource group..."
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Type
              </label>
              <select
                value={groupType}
                onChange={(e) => setGroupType(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="FREE_RESOURCE">Free Resource</option>
                <option value="COURSE">Course</option>
                <option value="ONE_ON_ONE">1-on-1 Coaching</option>
                <option value="GROUP_WORKSHOP">Group Workshop</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Price ($)
              </label>
              <input
                type="number"
                value={groupPrice}
                onChange={(e) => setGroupPrice(e.target.value)}
                min="0"
                step="1"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
          <div className="mt-4">
            <Button
              onClick={handleCreateGroup}
              disabled={creatingGroup || !groupTitle.trim()}
            >
              {creatingGroup ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Group"
              )}
            </Button>
          </div>
        </div>
      )}

      {/* Package groups with resources */}
      {packages.map((pkg) => {
        const isExpanded = expandedPackages.has(pkg.id);
        const isAddingHere = addingToPackageId === pkg.id;

        return (
          <div key={pkg.id} className="rounded-xl border bg-card shadow-sm">
            {/* Package header */}
            <button
              onClick={() => toggleExpand(pkg.id)}
              className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-muted/30"
            >
              <div className="flex items-center gap-3">
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                )}
                <div>
                  <h2 className="font-semibold text-foreground">{pkg.title}</h2>
                  <p className="text-xs text-muted-foreground">
                    {pkg.resources.length} resource
                    {pkg.resources.length !== 1 ? "s" : ""} ·{" "}
                    {pkg.price === 0 ? "Free" : `$${pkg.price}`}
                  </p>
                </div>
              </div>
              <Badge variant="outline" className="text-xs">
                {typeLabels[pkg.type] || pkg.type}
              </Badge>
            </button>

            {isExpanded && (
              <>
                <Separator />

                {/* Resource list */}
                {pkg.resources.length > 0 ? (
                  <div className="divide-y">
                    {pkg.resources.map((resource) => (
                      <div
                        key={resource.id}
                        className="flex items-center gap-4 px-6 py-3"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                          <ResourceIcon type={resource.type} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground">
                            {resource.title}
                          </p>
                          {resource.description && (
                            <p className="truncate text-xs text-muted-foreground">
                              {resource.description}
                            </p>
                          )}
                        </div>
                        <div className="hidden text-right text-xs text-muted-foreground sm:block">
                          {resource.fileName && (
                            <p className="font-mono">{resource.fileName}</p>
                          )}
                          {resource.fileSize && (
                            <p>{formatFileSize(resource.fileSize)}</p>
                          )}
                        </div>
                        <Badge variant="outline" className="shrink-0 text-xs">
                          {resource.type}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="shrink-0 text-red-600 hover:text-red-700 dark:text-red-400"
                          onClick={() =>
                            handleDeleteResource(resource.id, pkg.id)
                          }
                          disabled={deletingId === resource.id}
                        >
                          {deletingId === resource.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="h-3.5 w-3.5" />
                          )}
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="px-6 py-4 text-center text-sm text-muted-foreground">
                    No resources yet. Add one below.
                  </div>
                )}

                {/* Add resource form */}
                {isAddingHere ? (
                  <div className="border-t bg-muted/20 p-4">
                    <p className="mb-3 text-sm font-medium text-foreground">
                      Add Resource to {pkg.title}
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-medium text-muted-foreground">
                          Title
                        </label>
                        <input
                          type="text"
                          value={resTitle}
                          onChange={(e) => setResTitle(e.target.value)}
                          placeholder="e.g. Brand Voice Worksheet"
                          className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-muted-foreground">
                          Type
                        </label>
                        <select
                          value={resType}
                          onChange={(e) => setResType(e.target.value)}
                          className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        >
                          <option value="PDF">PDF</option>
                          <option value="GUIDE">Guide</option>
                          <option value="TEMPLATE">Template</option>
                          <option value="LINK">Link</option>
                          <option value="OTHER">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-muted-foreground">
                          Description (optional)
                        </label>
                        <input
                          type="text"
                          value={resDesc}
                          onChange={(e) => setResDesc(e.target.value)}
                          placeholder="Brief description..."
                          className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-muted-foreground">
                          File Name (optional)
                        </label>
                        <input
                          type="text"
                          value={resFileName}
                          onChange={(e) => setResFileName(e.target.value)}
                          placeholder="e.g. worksheet.pdf"
                          className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleAddResource(pkg.id)}
                        disabled={creatingRes || !resTitle.trim()}
                      >
                        {creatingRes ? (
                          <>
                            <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                            Adding...
                          </>
                        ) : (
                          "Add Resource"
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setAddingToPackageId(null);
                          setResTitle("");
                          setResDesc("");
                          setResFileName("");
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="border-t px-6 py-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-muted-foreground"
                      onClick={() => {
                        setAddingToPackageId(pkg.id);
                        setResTitle("");
                        setResDesc("");
                        setResFileName("");
                        setResType("PDF");
                      }}
                    >
                      <Plus className="mr-1.5 h-3.5 w-3.5" />
                      Add Resource
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        );
      })}

      {packages.length === 0 && (
        <div className="rounded-xl border bg-card p-8 text-center">
          <FolderPlus className="mx-auto h-8 w-8 text-muted-foreground" />
          <p className="mt-3 text-sm text-muted-foreground">
            No resource groups yet. Create one to start adding resources.
          </p>
        </div>
      )}
    </div>
  );
}
