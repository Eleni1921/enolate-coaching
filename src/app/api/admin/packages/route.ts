import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// Create a new package (resource group)
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { title, description, type, price } = await request.json();

  if (!title || !type) {
    return NextResponse.json(
      { error: "title and type are required" },
      { status: 400 }
    );
  }

  // Generate slug from title
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  // Check for duplicate slug
  const existing = await prisma.package.findUnique({ where: { slug } });
  if (existing) {
    return NextResponse.json(
      { error: "A package with a similar name already exists" },
      { status: 409 }
    );
  }

  // Get the next order number
  const lastPkg = await prisma.package.findFirst({ orderBy: { order: "desc" } });

  const pkg = await prisma.package.create({
    data: {
      title,
      slug,
      description: description || title,
      type,
      price: parseFloat(price) || 0,
      isActive: true,
      order: (lastPkg?.order || 0) + 1,
    },
  });

  return NextResponse.json({ package: pkg }, { status: 201 });
}
