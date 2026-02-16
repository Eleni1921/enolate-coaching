import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Text,
} from "@react-email/components";

interface MarketingEmailProps {
  name: string;
  subject: string;
  body: string;
  ctaText?: string;
  ctaUrl?: string;
}

export default function MarketingEmail({
  name,
  subject,
  body,
  ctaText,
  ctaUrl,
}: MarketingEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>{subject}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>{subject}</Heading>
          <Text style={text}>Hi {name},</Text>
          {body.split("\n").map((paragraph, i) => (
            <Text key={i} style={text}>
              {paragraph}
            </Text>
          ))}
          {ctaText && ctaUrl && (
            <Link style={button} href={ctaUrl}>
              {ctaText}
            </Link>
          )}
          <Hr style={hr} />
          <Text style={footer}>
            Enolate Coaching — Helping creators build with confidence.
          </Text>
          <Text style={unsubscribe}>
            You received this because you&apos;re a member of Enolate Coaching.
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

const button = {
  backgroundColor: "#7c3aed",
  borderRadius: "8px",
  color: "#ffffff",
  display: "inline-block",
  fontSize: "14px",
  fontWeight: "600" as const,
  padding: "12px 28px",
  textDecoration: "none",
  textAlign: "center" as const,
  margin: "16px 0",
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

const unsubscribe = {
  color: "#bbbbbb",
  fontSize: "11px",
  margin: "8px 0 0",
};
