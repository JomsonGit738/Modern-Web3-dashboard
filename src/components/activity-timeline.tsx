import { ArrowUpRight, ArrowDownLeft, Sparkles, Copy } from "lucide-react";
import { useMemo } from "react";

import { shortenAddress } from "@/lib/utils";
import { CardSection } from "./card-section";
import { CopyButton } from "./copy-button";
import { Badge } from "./ui/badge";

type ActivityItem = {
  type: "send" | "receive" | "mint";
  title: string;
  amount: string;
  token: string;
  hash: string;
  time: string;
};

const mockActivity: ActivityItem[] = [
  {
    type: "receive",
    title: "From 0x4c9...ab5e",
    amount: "+0.42",
    token: "ETH",
    hash: "0x6e2c7d2b8f9b2b4b6d9c",
    time: "2m ago"
  },
  {
    type: "send",
    title: "To 0xa7d...3e91",
    amount: "-50",
    token: "USDC",
    hash: "0x1f9b2b4b6d9c6e2c7d2b",
    time: "18m ago"
  },
  {
    type: "mint",
    title: "Minted L2 Pass",
    amount: "1",
    token: "NFT",
    hash: "0x9b2b4b6d9c6e2c7d2b8f",
    time: "1h ago"
  }
];

export function ActivityTimeline() {
  const activity = useMemo(() => mockActivity, []);

  return (
    <CardSection
      title="Activity"
      description="Recent mocked on-chain actions with hashes for copy."
      action={<Badge variant="muted">Mock data</Badge>}
    >
      <div className="space-y-4">
        {activity.map((item) => (
          <div
            key={item.hash}
            className="group flex items-start justify-between rounded-xl border border-border/60 bg-gradient-to-r from-card/80 to-muted/30 px-4 py-3 transition hover:border-primary/50 hover:shadow"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-full bg-primary/15 p-2 text-primary">
                {item.type === "send" ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : item.type === "receive" ? (
                  <ArrowDownLeft className="h-4 w-4" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
              </div>
              <div>
                <p className="text-sm font-semibold">{item.title}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>
                    {item.amount} {item.token}
                  </span>
                  <span>•</span>
                  <span>{item.time}</span>
                </div>
                <div className="mt-1 flex items-center gap-2 text-xs">
                  <span className="rounded-full bg-muted px-2 py-1 text-[11px] text-muted-foreground">
                    {shortenAddress(item.hash, 6)}
                  </span>
                  <CopyButton
                    value={item.hash}
                    label="Hash copied"
                    variant="ghost"
                    size="sm"
                    className="h-7 w-7 opacity-0 transition group-hover:opacity-100"
                  >
                    <Copy className="h-3 w-3" />
                  </CopyButton>
                </div>
              </div>
            </div>
            <Badge variant={item.type === "send" ? "destructive" : "secondary"}>{item.type}</Badge>
          </div>
        ))}
      </div>
    </CardSection>
  );
}
