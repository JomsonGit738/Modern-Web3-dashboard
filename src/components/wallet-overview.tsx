"use client";

import { CheckCircle2, Network, Wallet2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  useAccount,
  useBalance,
  useEnsName,
  useNetwork,
  useSwitchNetwork,
  useDisconnect
} from "wagmi";

import { shortenAddress } from "@/lib/utils";
import { CardSection } from "./card-section";
import { CopyButton } from "./copy-button";
import { EmptyState, ErrorState, LoadingState } from "./states";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Skeleton } from "./ui/skeleton";

const SUPPORTED_CHAIN_IDS = [1, 11155111];

export function WalletOverview() {
  const { address, isConnected } = useAccount();
  const { data: ensName } = useEnsName({ address, chainId: 1, enabled: Boolean(address) });
  const { chain } = useNetwork();
  const { disconnect } = useDisconnect();
  const {
    switchNetwork,
    isLoading: switching
  } = useSwitchNetwork({
    onSuccess() {
      toast.success("Network switched");
    }
  });
  const [showDetails, setShowDetails] = useState(true);

  const isSupported = useMemo(
    () => (chain ? SUPPORTED_CHAIN_IDS.includes(chain.id) : true),
    [chain]
  );

  useEffect(() => {
    if (chain && !isSupported) {
      toast.warning(`Switch to Mainnet or Sepolia to view on-chain data.`);
    }
  }, [chain, isSupported]);

  const balanceQuery = useBalance({
    address,
    chainId: chain?.id,
    enabled: Boolean(address) && isSupported
  });

  if (!isConnected) {
    return (
      <CardSection
        title="Wallet Overview"
        description="Connect a wallet to view balances, network, and ENS."
        className="border-dashed"
      >
        <EmptyState
          description="Use the Connect Wallet button in the header to get started."
          title="Wallet not connected"
        />
      </CardSection>
    );
  }

  if (chain && !isSupported) {
    return (
      <CardSection title="Wallet Overview" description="Switch to a supported network.">
        <div className="flex flex-col gap-3 rounded-lg border border-dashed border-amber-400/60 bg-amber-100/60 p-4 text-amber-800 dark:border-amber-500/50 dark:bg-amber-950/30 dark:text-amber-50">
          <div className="flex items-center gap-2 text-sm">
            <Network className="h-4 w-4" />
            Connected to {chain.name} (#{chain.id}) — switch to Mainnet or Sepolia.
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => switchNetwork?.(1)} disabled={switching}>
              Switch to Mainnet
            </Button>
            <Button size="sm" onClick={() => switchNetwork?.(11155111)} disabled={switching}>
              Switch to Sepolia
            </Button>
          </div>
        </div>
      </CardSection>
    );
  }

  return (
    <CardSection
      title="Wallet Overview"
      description="Live on-chain data with ENS, balances, and chain metadata."
      action={
        <Button variant="outline" size="sm" onClick={() => disconnect()}>
          Disconnect
        </Button>
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-border/70 bg-gradient-to-br from-card to-muted/40 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Wallet2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Address</p>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">
                    {ensName ? `${ensName} · ${shortenAddress(address)}` : shortenAddress(address)}
                  </span>
                  <Badge variant="muted" className="text-[11px]">
                    {chain?.name}
                  </Badge>
                </div>
              </div>
            </div>
            <CopyButton value={address ?? ""} label="Address copied" />
          </div>
          <div className="flex items-center justify-between rounded-xl bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-success" />
              Connected · Chain ID {chain?.id}
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="px-2 text-foreground"
              onClick={() => setShowDetails((prev) => !prev)}
            >
              {showDetails ? "Hide details" : "Show details"}
            </Button>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-border/70 bg-card/70 p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Native balance</p>
          {balanceQuery.isLoading ? (
            <Skeleton className="h-10 w-40" />
          ) : balanceQuery.isError ? (
            <ErrorState
              message="Balance unavailable. Check network/RPC and retry."
              onRetry={() => balanceQuery.refetch()}
            />
          ) : balanceQuery.data ? (
            <div className="text-3xl font-semibold">
              {Number(balanceQuery.data.formatted).toFixed(4)} {balanceQuery.data.symbol}
            </div>
          ) : (
            <LoadingState label="Fetching balance..." />
          )}
          <p className="text-xs text-muted-foreground">
            Real-time balance from the connected chain via public RPC.
          </p>
        </div>
      </div>

      {showDetails && (
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <DetailPill label="Network" value={chain?.name ?? "Unknown"} />
          <DetailPill label="Chain ID" value={chain?.id?.toString() ?? "-"} />
          <DetailPill label="Status" value="Connected" />
        </div>
      )}
    </CardSection>
  );
}

function DetailPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border/60 bg-muted/50 px-3 py-2 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
