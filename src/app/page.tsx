import Link from "next/link";
import { ArrowRight, Blocks, LayoutDashboard, ShieldCheck, Zap } from "lucide-react";

import { PageShell } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const highlights = [
  {
    title: "Wallet-first UX",
    description: "RainbowKit + wagmi with graceful states and native balance reads.",
    icon: LayoutDashboard
  },
  {
    title: "Design polish",
    description: "Gradient hero, glass cards, micro-interactions, responsive grid.",
    icon: Zap
  },
  {
    title: "Prototype-ready",
    description: "Mocked portfolio + activity for rapid demos without a backend.",
    icon: Blocks
  },
  {
    title: "Secure defaults",
    description: "Read-only by default with optional token balance lookups.",
    icon: ShieldCheck
  }
];

export default function HomePage() {
  return (
    <PageShell>
      <section className="container grid gap-10 pb-20 pt-10 md:grid-cols-2 md:pt-16">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-primary/10 px-4 py-2 text-sm text-primary">
            <Badge variant="secondary" className="bg-primary/20 text-primary">
              New
            </Badge>
            ChainBridge Web3 UI Showcase
          </div>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            Modern Web3 dashboard UI for rapid prototypes and POCs.
          </h1>
          <p className="text-lg text-muted-foreground">
            A polished Next.js + wagmi + RainbowKit frontend that highlights wallet connections,
            balances, mocked portfolio tiles, and delightful states. Frontend-only, ready for demos.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="shadow-glow">
              <Link href="/dashboard">
                Open dashboard <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/components">View UI kit</Link>
            </Button>
          </div>
          <div className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
            <div className="rounded-xl border border-border/60 bg-card/70 p-4">
              <p className="text-muted-foreground">Supported chains</p>
              <p className="text-base font-semibold text-foreground">Ethereum Mainnet, Sepolia</p>
            </div>
            <div className="rounded-xl border border-border/60 bg-card/70 p-4">
              <p className="text-muted-foreground">Stack</p>
              <p className="text-base font-semibold text-foreground">Next.js · wagmi · RainbowKit</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-indigo-400/20 to-transparent blur-3xl" />
          <div className="relative rounded-3xl border border-white/20 bg-white/80 p-6 shadow-2xl backdrop-blur-xl dark:border-slate-800/60 dark:bg-slate-900/70">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Demo mode</p>
                <p className="text-2xl font-semibold">UI Preview</p>
              </div>
              <Badge>Frontend-only</Badge>
            </div>
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-gradient-to-r from-primary/15 to-indigo-500/10 px-4 py-3">
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">Wallet</p>
                  <p className="text-lg font-semibold">RainbowKit + wagmi</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground shadow flex items-center justify-center">
                  <LayoutDashboard className="h-5 w-5" />
                </div>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-muted/60 px-4 py-3">
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">Reads</p>
                  <p className="font-semibold">Native balance, chain info</p>
                </div>
                <Badge variant="secondary">Live</Badge>
              </div>
              <div className="rounded-xl border border-dashed border-border/70 bg-background/80 px-4 py-3 text-sm text-muted-foreground">
                Optimized for interviews + demos. No backend required.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container grid gap-4 pb-24">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-wide text-primary">Highlights</p>
            <h2 className="text-2xl font-semibold">Why this UI stands out</h2>
          </div>
          <Badge variant="secondary">UX-focused</Badge>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                className="border-border/60 bg-card/70 shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
              >
                <CardContent className="flex flex-col gap-3 p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-base font-semibold">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
