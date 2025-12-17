"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Wallet, LayoutDashboard, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { walletConnectProjectId } from "@/lib/wagmi";
import { cn } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { ThemeToggle } from "./theme-toggle";

const navLinks = [
  { href: "/", label: "Home", icon: Sparkles },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard }
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="container flex items-center justify-between gap-4 py-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-indigo-400 text-white shadow-glow">
            <Wallet className="h-5 w-5" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm text-muted-foreground">ChainBridge</span>
            <span className="text-base">Web3 UI Showcase</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-all hover:text-primary",
                  active && "bg-primary/10 text-primary"
                )}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <div className="hidden md:block">
            <ConnectButton chainStatus="icon" showBalance={false} />
          </div>
        </div>
      </div>
      <div className="container pb-3 md:hidden">
        <div className="flex items-center justify-between rounded-xl border border-border/60 bg-card/60 px-3 py-2">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-2 py-1 text-sm",
                  active && "text-primary"
                )}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
          <ConnectButton chainStatus="icon" showBalance={false} />
        </div>
      </div>
      {!walletConnectProjectId && (
        <div className="border-t border-border/60 bg-amber-50/80 px-4 py-2 text-sm text-amber-700 dark:bg-amber-950/40 dark:text-amber-100">
          <div className="container flex items-center justify-between gap-2">
            <span>
              WalletConnect disabled - add `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` to enable QR flows.
            </span>
            <Badge variant="secondary">MetaMask still works</Badge>
          </div>
        </div>
      )}
    </header>
  );
}
