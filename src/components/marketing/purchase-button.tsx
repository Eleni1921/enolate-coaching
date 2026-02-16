"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PurchaseButton({
  packageId,
  packageSlug,
  price,
}: {
  packageId: string;
  packageSlug: string;
  price: number;
}) {
  const router = useRouter();
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isFree = price === 0;

  async function handlePurchase() {
    if (!session?.user) {
      router.push(`/login?callbackUrl=/packages/${packageSlug}`);
      return;
    }

    setLoading(true);
    setError("");

    try {
      if (isFree) {
        const res = await fetch("/api/packages/claim", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ packageId }),
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.error || "Something went wrong");
          setLoading(false);
          return;
        }

        router.push("/dashboard/packages");
      } else {
        const res = await fetch("/api/stripe/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ packageId }),
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.error || "Something went wrong");
          setLoading(false);
          return;
        }

        // Redirect to Stripe Checkout
        window.location.href = data.url;
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div>
      <Button
        className="w-full"
        size="lg"
        onClick={handlePurchase}
        disabled={loading}
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Processing...
          </>
        ) : (
          <>
            {isFree ? "Get Free Access" : "Buy Now"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>
      {error && (
        <p className="mt-2 text-center text-sm text-destructive">{error}</p>
      )}
    </div>
  );
}
