"use client";

import { Droplets } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { erc20ABI, useAccount, useContractRead, useNetwork } from "wagmi";

import { CardSection } from "./card-section";
import { EmptyState, ErrorState, LoadingState } from "./states";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Skeleton } from "./ui/skeleton";

export function TokenBalance() {
  const { address, isConnected } = useAccount();
  const { chain } = useNetwork();
  const [tokenAddress, setTokenAddress] = useState("0xdAC17F958D2ee523a2206206994597C13D831ec7"); // USDT
  const [submittedToken, setSubmittedToken] = useState(tokenAddress);

  const balanceQuery = useContractRead({
    address: submittedToken as `0x${string}`,
    abi: erc20ABI,
    functionName: "balanceOf",
    args: [address ?? "0x0000000000000000000000000000000000000000"],
    chainId: chain?.id,
    enabled: Boolean(isConnected && submittedToken && submittedToken.startsWith("0x"))
  });

  const decimalsQuery = useContractRead({
    address: submittedToken as `0x${string}`,
    abi: erc20ABI,
    functionName: "decimals",
    chainId: chain?.id,
    enabled: Boolean(isConnected && submittedToken && submittedToken.startsWith("0x"))
  });

  const symbolQuery = useContractRead({
    address: submittedToken as `0x${string}`,
    abi: erc20ABI,
    functionName: "symbol",
    chainId: chain?.id,
    enabled: Boolean(isConnected && submittedToken && submittedToken.startsWith("0x"))
  });

  const handleSubmit = () => {
    if (!tokenAddress.startsWith("0x") || tokenAddress.length < 10) {
      toast.error("Enter a valid token address");
      return;
    }
    setSubmittedToken(tokenAddress);
    toast.success("Token address updated");
  };

  const hasError = balanceQuery.isError || decimalsQuery.isError || symbolQuery.isError;
  const isLoading = balanceQuery.isLoading || decimalsQuery.isLoading || symbolQuery.isLoading;
  const decimals = decimalsQuery.data as number | undefined;
  const symbol = (symbolQuery.data as string | undefined) ?? "Token";

  const rawBalance = balanceQuery.data as bigint | undefined;
  const balance =
    rawBalance !== undefined && decimals !== undefined
      ? Number(rawBalance) / 10 ** decimals
      : null;

  return (
    <CardSection
      title="ERC20 Balance"
      description="Enter a token address to fetch balance (read-only)."
      action={<Badge variant="muted">Optional</Badge>}
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            value={tokenAddress}
            onChange={(e) => setTokenAddress(e.target.value)}
            placeholder="0x..."
            className="font-mono text-xs"
          />
          <Button onClick={handleSubmit} className="sm:w-[160px]">
            Load token
          </Button>
        </div>
        {!isConnected ? (
          <EmptyState title="Connect your wallet" description="Balance will show after connecting." />
        ) : hasError ? (
          <ErrorState message="Unable to read token. Check the address and network." />
        ) : isLoading ? (
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-16" />
          </div>
        ) : balance !== null ? (
          <div className="flex items-center justify-between rounded-xl border border-border/70 bg-gradient-to-r from-primary/10 via-card to-muted/40 px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary/15 p-2 text-primary">
                <Droplets className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Balance</p>
                <p className="text-xl font-semibold">
                  {balance.toFixed(4)} {symbol}
                </p>
              </div>
            </div>
            <Badge variant="secondary">Chain #{chain?.id ?? "-"} </Badge>
          </div>
        ) : (
          <LoadingState label="No data yet. Check the token or network." />
        )}
        <p className="text-xs text-muted-foreground">
          Safe read-only call with viem · works on Mainnet and Sepolia. Errors are surfaced via toast.
        </p>
      </div>
    </CardSection>
  );
}
