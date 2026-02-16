import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { packageId, resourceId, completed } = await request.json();

  if (!packageId || !resourceId || typeof completed !== "boolean") {
    return NextResponse.json(
      { error: "packageId, resourceId, and completed (boolean) are required" },
      { status: 400 }
    );
  }

  const userId = session.user.id;

  // Verify the user owns this package
  const purchase = await prisma.purchase.findUnique({
    where: {
      userId_packageId: { userId, packageId },
    },
  });

  if (!purchase || purchase.status !== "COMPLETED") {
    return NextResponse.json(
      { error: "You do not have access to this package" },
      { status: 403 }
    );
  }

  // Verify the resource belongs to this package
  const resource = await prisma.resource.findFirst({
    where: { id: resourceId, packageId },
  });

  if (!resource) {
    return NextResponse.json(
      { error: "Resource not found in this package" },
      { status: 404 }
    );
  }

  // Get or create progress record
  let progress = await prisma.userProgress.findUnique({
    where: {
      userId_packageId: { userId, packageId },
    },
  });

  const currentCompleted: string[] = progress?.completedResources
    ? JSON.parse(progress.completedResources)
    : [];

  let newCompleted: string[];
  if (completed) {
    newCompleted = currentCompleted.includes(resourceId)
      ? currentCompleted
      : [...currentCompleted, resourceId];
  } else {
    newCompleted = currentCompleted.filter((id) => id !== resourceId);
  }

  // Determine overall status
  const totalResources = await prisma.resource.count({
    where: { packageId },
  });

  let status: string;
  if (newCompleted.length === 0) {
    status = "NOT_STARTED";
  } else if (newCompleted.length >= totalResources) {
    status = "COMPLETED";
  } else {
    status = "IN_PROGRESS";
  }

  // Upsert progress
  progress = await prisma.userProgress.upsert({
    where: {
      userId_packageId: { userId, packageId },
    },
    create: {
      userId,
      packageId,
      status,
      completedResources: JSON.stringify(newCompleted),
    },
    update: {
      status,
      completedResources: JSON.stringify(newCompleted),
    },
  });

  return NextResponse.json({
    status: progress.status,
    completedResources: newCompleted,
    totalResources,
  });
}
