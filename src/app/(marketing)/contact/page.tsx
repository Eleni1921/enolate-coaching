import type { Metadata } from "next";
import { ContactForm } from "@/components/marketing/contact-form";

export const metadata: Metadata = {
  title: "Contact — Enolate Coaching",
  description:
    "Get in touch with Enolate Coaching. Ask questions, share your goals, or book a session.",
};

export default function ContactPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl">
          <h1 className="text-center text-4xl font-bold tracking-tight text-foreground">
            Get in Touch
          </h1>
          <p className="mt-4 text-center text-lg text-muted-foreground">
            Have a question or want to learn more? Send me a message and
            I&apos;ll get back to you soon.
          </p>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
