import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// Create a resource
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { packageId, title, description, type, fileName, fileSize } =
    await request.json();

  if (!packageId || !title || !type) {
    return NextResponse.json(
      { error: "packageId, title, and type are required" },
      { status: 400 }
    );
  }

  // Get the next order number
  const lastResource = await prisma.resource.findFirst({
    where: { packageId },
    orderBy: { order: "desc" },
  });

  const resource = await prisma.resource.create({
    data: {
      packageId,
      title,
      description: description || null,
      type,
      fileName: fileName || null,
      fileSize: fileSize ? parseInt(fileSize) : null,
      order: (lastResource?.order || 0) + 1,
    },
  });

  return NextResponse.json({ resource }, { status: 201 });
}

// Delete a resource
export async function DELETE(request: Request) {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "Resource ID is required" }, { status: 400 });
  }

  await prisma.resource.delete({ where: { id } });

  return NextResponse.json({ message: "Resource deleted" });
}
