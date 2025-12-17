import { getDefaultWallets, connectorsForWallets } from "@rainbow-me/rainbowkit";
import { metaMaskWallet, walletConnectWallet, rainbowWallet, coinbaseWallet } from "@rainbow-me/rainbowkit/wallets";
import { createConfig, configureChains } from "wagmi";
import { mainnet, sepolia } from "wagmi/chains";
import { jsonRpcProvider } from "wagmi/providers/jsonRpc";
import { publicProvider } from "wagmi/providers/public";

const walletConnectProjectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "";

const { chains, publicClient, webSocketPublicClient } = configureChains(
  [mainnet, sepolia],
  [
    jsonRpcProvider({
      rpc: (chain) => {
        if (chain.id === mainnet.id && process.env.NEXT_PUBLIC_MAINNET_RPC_URL) {
          return { http: process.env.NEXT_PUBLIC_MAINNET_RPC_URL };
        }
        if (chain.id === sepolia.id && process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL) {
          return { http: process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL };
        }
        return null;
      }
    }),
    publicProvider()
  ]
);

const { wallets } = getDefaultWallets({
  appName: "ChainBridge Web3 UI Showcase",
  projectId: walletConnectProjectId || "demo",
  chains
});

const connectors = connectorsForWallets([
  ...wallets,
  {
    groupName: "More",
    wallets: [
      metaMaskWallet({ projectId: walletConnectProjectId || "demo", chains }),
      rainbowWallet({ projectId: walletConnectProjectId || "demo", chains }),
      walletConnectWallet({ projectId: walletConnectProjectId || "demo", chains }),
      coinbaseWallet({ appName: "ChainBridge Web3 UI Showcase", chains })
    ]
  }
]);

export const wagmiConfig = createConfig({
  autoConnect: true,
  connectors,
  publicClient,
  webSocketPublicClient
});

export { chains, walletConnectProjectId };
