"use client";

import "@rainbow-me/rainbowkit/styles.css";

import { RainbowKitProvider, lightTheme, darkTheme, Theme } from "@rainbow-me/rainbowkit";
import { ThemeProvider as NextThemeProvider, useTheme } from "next-themes";
import { ReactNode, useMemo } from "react";
import { Toaster } from "sonner";
import { WagmiConfig } from "wagmi";

import { chains, wagmiConfig } from "@/lib/wagmi";

type ProvidersProps = {
  children: ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  return (
    <WagmiConfig config={wagmiConfig}>
      <NextThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <RainbowThemeProvider>{children}</RainbowThemeProvider>
      </NextThemeProvider>
    </WagmiConfig>
  );
}

function RainbowThemeProvider({ children }: ProvidersProps) {
  const { resolvedTheme } = useTheme();

  const theme: Theme = useMemo(
    () =>
      resolvedTheme === "dark"
        ? darkTheme({
            accentColor: "#7c3aed",
            accentColorForeground: "#0b1224",
            borderRadius: "medium",
            overlayBlur: "small"
          })
        : lightTheme({
            accentColor: "#7367f0",
            accentColorForeground: "#f8fafc",
            borderRadius: "medium",
            overlayBlur: "small"
          }),
    [resolvedTheme]
  );

  return (
    <RainbowKitProvider modalSize="wide" chains={chains} theme={theme} coolMode>
      {children}
      <Toaster richColors position="top-right" closeButton />
    </RainbowKitProvider>
  );
}
