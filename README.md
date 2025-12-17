# ChainBridge Web3 UI Showcase

Modern, frontend-only Web3 dashboard built with **Next.js (App Router) + TypeScript**, **wagmi + viem + RainbowKit**, **TailwindCSS + shadcn/ui-style components**, and **next-themes**. It demonstrates wallet connects, on-chain reads, polished UI states, and prototype-friendly mocked data for a “Fullstack Web3 Developer (POCs/Prototypes)” role.

## Features
- Responsive, modern UI with hero, dashboard, and UI kit pages
- RainbowKit wallet connect (MetaMask works even without WalletConnect project id)
- On-chain reads: native balance, chain metadata, ENS, optional ERC20 balance lookup
- Mocked portfolio tiles and activity timeline for realistic demos
- Theme toggle (light/dark/system), copy-to-clipboard helpers, skeleton/empty/error states
- UX polish: gradients, glass cards, hover/transition states, sticky navbar

## Getting Started
1) Install pnpm if needed: `npm i -g pnpm`  
2) Install dependencies:
```bash
pnpm install
```
3) Copy env template and set your values:
```bash
cp .env.example .env.local
```
   - `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` (required for WalletConnect; MetaMask still works without it)
   - `NEXT_PUBLIC_SEPOLIA_RPC_URL` (optional; defaults to public RPC)
   - `NEXT_PUBLIC_MAINNET_RPC_URL` (optional; use if mainnet public RPC is rate limited)
4) Run the dev server:
```bash
pnpm dev
```
5) Open `http://localhost:3000` and explore `/dashboard` and `/components`.

## Screenshots
- `screenshots/hero.png` – Landing hero  
- `screenshots/dashboard.png` – Dashboard with wallet overview  
- `screenshots/components.png` – UI kit samples  

(Place actual screenshots in the `screenshots/` folder.)

## What This Project Demonstrates
- **Frontend craft:** Tailored typography, spacing, gradients, glass panels, micro-interactions.
- **Web3 fundamentals:** Wallet connect, chain-aware reads, ENS, native + ERC20 balance fetches.
- **Product thinking:** Realistic mocked portfolio tiles & activity feed for demos without backend.
- **DX & quality:** TypeScript strictness, eslint + prettier, reusable shadcn-style components, light/dark themes.
- **State handling:** Loading, empty, error, and wrong-network states with helpful CTAs.

## Scripts
- `pnpm dev` – start dev server  
- `pnpm build` – production build  
- `pnpm start` – run production server  
- `pnpm lint` – lint with ESLint  
- `pnpm format` – format with Prettier  

## Notes
- Supported chains: **Mainnet** and **Sepolia**.
- WalletConnect banner appears if the project id is missing; MetaMask still works.
- Transaction button is mocked to show optimistic/toast flows; no actual writes occur.
