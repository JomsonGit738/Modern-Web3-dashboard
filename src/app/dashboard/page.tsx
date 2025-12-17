import { ArrowRight, Flame, Rocket, Shield } from "lucide-react";
import Link from "next/link";

import { ActivityTimeline } from "@/components/activity-timeline";
import { PageShell } from "@/components/page-shell";
import { PortfolioTiles } from "@/components/portfolio-tiles";
import { TokenBalance } from "@/components/token-balance";
import { WalletOverview } from "@/components/wallet-overview";
import { Button } from "@/components/ui/button";
import { MockTransactionCard } from "@/components/mock-transaction-card";

const badges = [
  { label: "App Router", icon: Rocket },
  { label: "Tailwind + shadcn", icon: Flame },
  { label: "Wagmi + RainbowKit", icon: Shield }
];

export default function DashboardPage() {
  return (
    <PageShell>
      <section className="container pb-6 pt-6 md:pt-10">
        <div className="rounded-3xl border border-border/60 bg-gradient-to-r from-primary/15 via-indigo-500/10 to-emerald-400/10 p-[1px] shadow-xl">
          <div className="flex flex-col gap-6 rounded-[22px] bg-background/80 px-6 py-6 backdrop-blur xl:flex-row xl:items-center xl:justify-between">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-wide text-primary">Dashboard</p>
              <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">
                Live wallet data, elegant UI, and prototype-friendly patterns.
              </h1>
              <p className="text-base text-muted-foreground sm:max-w-2xl">
                Connect a wallet to pull balances, chain metadata, and token balances. Mocked
                portfolio + activity keep the UI meaningful without a backend.
              </p>
              <div className="flex flex-wrap gap-3">
                {badges.map((item) => {
                  const Icon = item.icon;
                  return (
                    <span
                      key={item.label}
                      className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/70 px-3 py-2 text-xs font-medium text-muted-foreground"
                    >
                      <Icon className="h-4 w-4 text-primary" />
                      {item.label}
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="flex flex-col gap-3 rounded-2xl border border-border/70 bg-card/70 p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">Prototype</p>
                  <p className="text-lg font-semibold">Frontend only</p>
                </div>
                <Button variant="secondary" asChild>
                  <Link href="/components">
                    View UI kit <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                No backend or API keys required for core experience. WalletConnect is optional.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container grid gap-6 pb-16">
        <WalletOverview />
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <PortfolioTiles />
            <TokenBalance />
          </div>
          <div className="space-y-6">
            <ActivityTimeline />
            <MockTransactionCard />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
