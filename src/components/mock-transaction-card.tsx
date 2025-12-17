"use client";

import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function MockTransactionCard() {
  const handleClick = () =>
    import("sonner").then(({ toast }) => {
      toast.promise(new Promise((resolve) => setTimeout(resolve, 1400)), {
        loading: "Submitting transaction...",
        success: "Transaction simulated (no chain write).",
        error: "Something went wrong."
      });
    });

  return (
    <Card className="border-border/60 bg-card/70 shadow-sm">
      <CardHeader>
        <CardTitle>Simulated transaction</CardTitle>
        <CardDescription>
          Frontend-only button to show optimistic UI and toast feedback.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          No real write is performed. Use this to demonstrate motion, hover, and button states.
        </p>
        <Button className="w-full" onClick={handleClick}>
          Send mock transaction
        </Button>
      </CardContent>
    </Card>
  );
}
