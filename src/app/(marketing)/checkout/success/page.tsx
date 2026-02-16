import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CheckoutSuccessPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-md px-4 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
          <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
        </div>
        <h1 className="mt-6 text-3xl font-bold text-foreground">
          Payment Successful!
        </h1>
        <p className="mt-4 text-muted-foreground">
          Thank you for your purchase. Your package is now available in your
          dashboard. You&apos;ll also receive a confirmation email shortly.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button size="lg" asChild>
            <Link href="/dashboard/packages">
              Go to My Packages
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/packages">Browse More</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
