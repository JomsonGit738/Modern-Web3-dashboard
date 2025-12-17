import { BarChart3, Coins, ShieldCheck } from "lucide-react";

import { CardSection } from "./card-section";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const tiles = [
  {
    name: "ETH Main Wallet",
    value: "$12,430.13",
    change: "+2.4%",
    chain: "Mainnet",
    icon: Coins,
    accent: "from-primary/20 to-primary/5"
  },
  {
    name: "DeFi Experiments",
    value: "$8,210.00",
    change: "-1.1%",
    chain: "Sepolia",
    icon: BarChart3,
    accent: "from-amber-400/30 to-amber-50/10"
  },
  {
    name: "Security Vault",
    value: "$3,980.55",
    change: "+0.2%",
    chain: "Mainnet",
    icon: ShieldCheck,
    accent: "from-emerald-400/25 to-emerald-50/10"
  }
];

export function PortfolioTiles() {
  return (
    <CardSection
      title="Portfolio Tiles"
      description="Mocked allocations to showcase card UI and metrics."
      action={<Badge variant="muted">Sample data</Badge>}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
        {tiles.map((tile) => {
          const Icon = tile.icon;
          const isPositive = tile.change.startsWith("+");
          return (
            <Card
              key={tile.name}
              className="group border-border/60 bg-card/70 shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              <CardHeader className="flex-row flex-wrap items-start justify-between gap-3 md:flex-nowrap md:items-center">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${tile.accent} text-primary`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{tile.name}</CardTitle>
                    <Badge variant="secondary" className="mt-1">
                      {tile.chain}
                    </Badge>
                  </div>
                </div>
                <Badge variant={isPositive ? "success" : "destructive"} className="whitespace-nowrap shrink-0">
                  {tile.change}
                </Badge>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Portfolio value</p>
                <p className="text-2xl font-semibold leading-tight">{tile.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Updated just now · Snapshot for UI only
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </CardSection>
  );
}
