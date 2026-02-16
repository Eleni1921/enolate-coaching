import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { sendPurchaseConfirmationEmail } from "@/lib/send-email";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { packageId } = await request.json();
    if (!packageId) {
      return NextResponse.json(
        { error: "Package ID is required" },
        { status: 400 }
      );
    }

    const pkg = await prisma.package.findUnique({
      where: { id: packageId },
    });

    if (!pkg || !pkg.isActive) {
      return NextResponse.json(
        { error: "Package not found" },
        { status: 404 }
      );
    }

    if (pkg.price > 0) {
      return NextResponse.json(
        { error: "This package requires payment" },
        { status: 400 }
      );
    }

    // Check if already claimed
    const existingPurchase = await prisma.purchase.findUnique({
      where: {
        userId_packageId: {
          userId: session.user.id,
          packageId: pkg.id,
        },
      },
    });

    if (existingPurchase) {
      return NextResponse.json(
        { error: "You already have this package" },
        { status: 400 }
      );
    }

    // Create purchase record for free package
    await prisma.purchase.create({
      data: {
        userId: session.user.id,
        packageId: pkg.id,
        status: "COMPLETED",
        amount: 0,
        currency: "USD",
      },
    });

    // Create progress tracker
    await prisma.userProgress.create({
      data: {
        userId: session.user.id,
        packageId: pkg.id,
        status: "NOT_STARTED",
      },
    });

    // Send confirmation email (non-blocking)
    const user = await prisma.user.findUnique({ where: { id: session.user.id } });
    if (user?.email) {
      sendPurchaseConfirmationEmail(
        user.id,
        user.email,
        user.name || "there",
        pkg.title,
        0
      ).catch(() => {});
    }

    return NextResponse.json(
      { message: "Package claimed successfully" },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
