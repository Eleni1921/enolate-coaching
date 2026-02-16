import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  // Find the resource
  const resource = await prisma.resource.findUnique({
    where: { id },
    include: { package: true },
  });

  if (!resource) {
    return NextResponse.json({ error: "Resource not found" }, { status: 404 });
  }

  // Check if user has purchased the parent package
  const purchase = await prisma.purchase.findUnique({
    where: {
      userId_packageId: {
        userId: session.user.id,
        packageId: resource.packageId,
      },
    },
  });

  if (!purchase || purchase.status !== "COMPLETED") {
    return NextResponse.json(
      { error: "You do not have access to this resource" },
      { status: 403 }
    );
  }

  // If there's a fileUrl (S3/Blob), redirect to it
  if (resource.fileUrl) {
    return NextResponse.redirect(resource.fileUrl);
  }

  // For now, return a placeholder response since files aren't uploaded yet
  // In production, this would stream the file from storage
  return NextResponse.json({
    message: "File download will be available once file storage is configured",
    resource: {
      id: resource.id,
      title: resource.title,
      fileName: resource.fileName,
    },
  });
}
