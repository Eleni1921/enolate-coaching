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

interface WelcomeEmailProps {
  name: string;
  loginUrl?: string;
}

export default function WelcomeEmail({
  name,
  loginUrl = "https://enolate.com/login",
}: WelcomeEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Welcome to Enolate Coaching — let&apos;s level up your content!</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Welcome to Enolate Coaching!</Heading>
          <Text style={text}>Hi {name},</Text>
          <Text style={text}>
            Thanks for creating your account! You&apos;re now part of a community
            of creators who are leveling up their content game.
          </Text>
          <Text style={text}>Here&apos;s what you can do next:</Text>
          <Section style={bulletSection}>
            <Text style={bulletItem}>
              Browse our free and paid packages to find the right fit
            </Text>
            <Text style={bulletItem}>
              Claim the free Content Starter Kit to get started immediately
            </Text>
            <Text style={bulletItem}>
              Book a 1-on-1 coaching session for personalized guidance
            </Text>
          </Section>
          <Section style={buttonSection}>
            <Link style={button} href={loginUrl}>
              Go to Your Dashboard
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

const bulletSection = {
  paddingLeft: "16px",
  margin: "8px 0 20px",
};

const bulletItem = {
  color: "#4a4a4a",
  fontSize: "14px",
  lineHeight: "24px",
  margin: "0 0 6px",
  paddingLeft: "8px",
  borderLeft: "3px solid #7c3aed",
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
