import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { getStripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { sendPurchaseConfirmationEmail } from "@/lib/send-email";
import type Stripe from "stripe";

export async function POST(request: Request) {
  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header" },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    event = getStripe().webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json(
      { error: "Invalid signature" },
      { status: 400 }
    );
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.userId;
      const packageId = session.metadata?.packageId;

      if (!userId || !packageId) {
        console.error("Missing metadata in checkout session");
        break;
      }

      // Create or update purchase record
      await prisma.purchase.upsert({
        where: {
          userId_packageId: { userId, packageId },
        },
        create: {
          userId,
          packageId,
          status: "COMPLETED",
          stripeSessionId: session.id,
          stripePaymentId: session.payment_intent as string,
          amount: (session.amount_total || 0) / 100,
          currency: session.currency?.toUpperCase() || "USD",
        },
        update: {
          status: "COMPLETED",
          stripeSessionId: session.id,
          stripePaymentId: session.payment_intent as string,
          amount: (session.amount_total || 0) / 100,
        },
      });

      // Create progress tracker
      await prisma.userProgress.upsert({
        where: {
          userId_packageId: { userId, packageId },
        },
        create: {
          userId,
          packageId,
          status: "NOT_STARTED",
        },
        update: {},
      });

      // Send purchase confirmation email (non-blocking)
      const user = await prisma.user.findUnique({ where: { id: userId } });
      const pkg = await prisma.package.findUnique({ where: { id: packageId } });
      if (user?.email && pkg) {
        sendPurchaseConfirmationEmail(
          user.id,
          user.email,
          user.name || "there",
          pkg.title,
          (session.amount_total || 0) / 100,
          session.currency?.toUpperCase() || "USD"
        ).catch(() => {});
      }
      console.log(`Purchase completed: user=${userId}, package=${packageId}`);
      break;
    }

    case "charge.refunded": {
      const charge = event.data.object as Stripe.Charge;
      const paymentIntentId = charge.payment_intent as string;

      if (paymentIntentId) {
        // Find and update purchase by stripe payment ID
        const purchase = await prisma.purchase.findFirst({
          where: { stripePaymentId: paymentIntentId },
        });

        if (purchase) {
          await prisma.purchase.update({
            where: { id: purchase.id },
            data: { status: "REFUNDED" },
          });
          console.log(`Purchase refunded: ${purchase.id}`);
        }
      }
      break;
    }

    default:
      // Unhandled event type
      break;
  }

  return NextResponse.json({ received: true });
}
