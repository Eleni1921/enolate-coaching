import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface PurchaseConfirmationEmailProps {
  name: string;
  packageTitle: string;
  amount: number;
  currency?: string;
  dashboardUrl?: string;
}

export default function PurchaseConfirmationEmail({
  name,
  packageTitle,
  amount,
  currency = "USD",
  dashboardUrl = "https://enolate.com/dashboard",
}: PurchaseConfirmationEmailProps) {
  const formattedAmount =
    amount === 0
      ? "Free"
      : new Intl.NumberFormat("en-US", {
          style: "currency",
          currency,
        }).format(amount);

  return (
    <Html>
      <Head />
      <Preview>
        Your purchase of {packageTitle} is confirmed!
      </Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Purchase Confirmed!</Heading>
          <Text style={text}>Hi {name},</Text>
          <Text style={text}>
            Great news — you now have access to <strong>{packageTitle}</strong>!
          </Text>

          <Section style={receiptBox}>
            <Text style={receiptLabel}>Package</Text>
            <Text style={receiptValue}>{packageTitle}</Text>
            <Text style={receiptLabel}>Amount</Text>
            <Text style={receiptValue}>{formattedAmount}</Text>
          </Section>

          <Text style={text}>
            Head to your dashboard to access your resources, track your progress,
            and start learning.
          </Text>

          <Section style={buttonSection}>
            <Link style={button} href={dashboardUrl}>
              View in Dashboard
            </Link>
          </Section>

          <Hr style={hr} />
          <Text style={footer}>
            Enolate Coaching — Helping creators build with confidence.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#f6f6f6",
  fontFamily:
    "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "40px 32px",
  borderRadius: "12px",
  maxWidth: "560px",
};

const h1 = {
  color: "#1a1a1a",
  fontSize: "24px",
  fontWeight: "700" as const,
  margin: "0 0 24px",
};

const text = {
  color: "#4a4a4a",
  fontSize: "15px",
  lineHeight: "26px",
  margin: "0 0 12px",
};

const receiptBox = {
  backgroundColor: "#f9f5ff",
  borderRadius: "8px",
  padding: "20px 24px",
  margin: "20px 0",
  border: "1px solid #ede9fe",
};

const receiptLabel = {
  color: "#999999",
  fontSize: "12px",
  fontWeight: "600" as const,
  textTransform: "uppercase" as const,
  margin: "0 0 2px",
  letterSpacing: "0.5px",
};

const receiptValue = {
  color: "#1a1a1a",
  fontSize: "16px",
  fontWeight: "600" as const,
  margin: "0 0 12px",
};

const buttonSection = {
  textAlign: "center" as const,
  margin: "28px 0",
};

const button = {
  backgroundColor: "#7c3aed",
  borderRadius: "8px",
  color: "#ffffff",
  display: "inline-block",
  fontSize: "14px",
  fontWeight: "600" as const,
  padding: "12px 28px",
  textDecoration: "none",
};

const hr = {
  borderColor: "#e5e5e5",
  margin: "28px 0",
};

const footer = {
  color: "#999999",
  fontSize: "12px",
  margin: "0",
};
