import { getResend, EMAIL_FROM } from "@/lib/resend";
import { prisma } from "@/lib/prisma";
import WelcomeEmail from "@/emails/welcome";
import PurchaseConfirmationEmail from "@/emails/purchase-confirmation";
import MarketingEmail from "@/emails/marketing-template";

const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

export async function sendWelcomeEmail(userId: string, name: string, email: string) {
  try {
    const resend = getResend();
    const { data } = await resend.emails.send({
      from: EMAIL_FROM,
      to: email,
      subject: "Welcome to Enolate Coaching!",
      react: WelcomeEmail({
        name,
        loginUrl: `${baseUrl}/dashboard`,
      }),
    });

    await prisma.emailLog.create({
      data: {
        userId,
        type: "WELCOME",
        subject: "Welcome to Enolate Coaching!",
        resendId: data?.id || null,
        status: "SENT",
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Failed to send welcome email:", error);
    await prisma.emailLog.create({
      data: {
        userId,
        type: "WELCOME",
        subject: "Welcome to Enolate Coaching!",
        status: "FAILED",
        metadata: JSON.stringify({ error: String(error) }),
      },
    });
    return { success: false, error };
  }
}

export async function sendPurchaseConfirmationEmail(
  userId: string,
  email: string,
  name: string,
  packageTitle: string,
  amount: number,
  currency: string = "USD"
) {
  try {
    const resend = getResend();
    const subject = amount === 0
      ? `You claimed ${packageTitle}!`
      : `Purchase confirmed: ${packageTitle}`;

    const { data } = await resend.emails.send({
      from: EMAIL_FROM,
      to: email,
      subject,
      react: PurchaseConfirmationEmail({
        name,
        packageTitle,
        amount,
        currency,
        dashboardUrl: `${baseUrl}/dashboard`,
      }),
    });

    await prisma.emailLog.create({
      data: {
        userId,
        type: "PURCHASE_CONFIRMATION",
        subject,
        resendId: data?.id || null,
        status: "SENT",
        metadata: JSON.stringify({ packageTitle, amount }),
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Failed to send purchase confirmation email:", error);
    await prisma.emailLog.create({
      data: {
        userId,
        type: "PURCHASE_CONFIRMATION",
        subject: `Purchase confirmed: ${packageTitle}`,
        status: "FAILED",
        metadata: JSON.stringify({ error: String(error) }),
      },
    });
    return { success: false, error };
  }
}

export async function sendMarketingEmail(
  userId: string,
  email: string,
  name: string,
  subject: string,
  body: string,
  ctaText?: string,
  ctaUrl?: string
) {
  try {
    const resend = getResend();
    const { data } = await resend.emails.send({
      from: EMAIL_FROM,
      to: email,
      subject,
      react: MarketingEmail({ name, subject, body, ctaText, ctaUrl }),
    });

    await prisma.emailLog.create({
      data: {
        userId,
        type: "MARKETING",
        subject,
        resendId: data?.id || null,
        status: "SENT",
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Failed to send marketing email:", error);
    await prisma.emailLog.create({
      data: {
        userId,
        type: "MARKETING",
        subject,
        status: "FAILED",
        metadata: JSON.stringify({ error: String(error) }),
      },
    });
    return { success: false, error };
  }
}
