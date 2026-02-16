import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CheckoutCancelPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-md px-4 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <XCircle className="h-8 w-8 text-muted-foreground" />
        </div>
        <h1 className="mt-6 text-3xl font-bold text-foreground">
          Payment Cancelled
        </h1>
        <p className="mt-4 text-muted-foreground">
          Your payment was not completed. No charges were made. You can try
          again whenever you&apos;re ready.
        </p>
        <div className="mt-8">
          <Button size="lg" asChild>
            <Link href="/packages">Back to Packages</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
