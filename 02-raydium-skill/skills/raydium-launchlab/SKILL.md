---
name: raydium-launchlab
description: Build and deploy Solana token launchpads, bonding curves, and automatic CPMM/CLMM liquidity graduation using Raydium LaunchLab and @raydium-io/raydium-sdk-v2. Use whenever a developer asks to launch a token with a bonding curve, build a custom launchpad with platform fee sharing, configure flexible quote-token pairs (SOL, USDC, or custom SPL), or graduate liquidity into a Raydium CPMM pool.
---

# Raydium LaunchLab & CPMM Graduation Skill

## When to Use Raydium LaunchLab vs. Direct CPMM
- **Use LaunchLab (`raydium.launchpad.createLaunchpad`)** when building a token launchpad, bonding curve, creator-token platform, or fair launch that needs automatic graduation into locked Raydium liquidity—especially when configuring custom platform fee splits (`platformId`) or non-SOL quote-token pairing (`mintB`).
- **Use Direct CPMM (`raydium.cpmm.createPool`)** when launching an existing SPL or **Token-2022** asset (e.g., RWA, vaulted collectible, or bridged NTT/OFT token) directly into a constant-product pool without a bonding curve.
- **Use CLMM (`raydium.clmm.createPool`)** when launching a blue-chip or stable/pegged pair that needs concentrated liquidity ranges.

## Core SDK Setup
Install `@raydium-io/raydium-sdk-v2`, `@solana/web3.js`, `@solana/spl-token`, and `bn.js`.

```ts
import { Raydium } from '@raydium-io/raydium-sdk-v2'

const raydium = await Raydium.load({
  owner, // Keypair or PublicKey (browser wallet)
  connection,
  cluster: 'mainnet', // or 'devnet'
  disableFeatureCheck: true,
})
```

## Key LaunchLab Capabilities to Configure
1. **Graduation Venue (`migrateType`):** Set `migrateType: 'cpmm'` to graduate bonding-curve liquidity directly into a Raydium CPMM pool with locked LP.
2. **Custom Platform Revenue (`platformId`):** Register a platform config via `raydium.launchpad.createPlatformConfig` and pass `platformId` to earn a configurable share of trading and graduation fees.
3. **Creator Fee Sharing (`creatorFeeOn`):** Use `CpmmCreatorFeeOn.OnlyTokenB` (default) or `CpmmCreatorFeeOn.BothToken` to route post-graduation pool fees back to creators.
4. **Flexible Quote Pairing (`mintB`):** Supports pairing against SOL (`NATIVE_MINT`) or custom SPL quote tokens via `getPdaLaunchpadConfigId(programId, quoteMint, curveType, index)`.
5. **Create-Only vs. Atomic Dev Buy:** Set `createOnly: true` to deploy the mint and curve without buying, or `createOnly: false` with `buyAmount` and `slippage` to bundle the initial buy.

## Common Pitfalls & Guardrails
- **Use real SDK v2 namespaces:** Always call `raydium.launchpad.createLaunchpad(...)`—never `raydium.launchLab.createToken(...)`.
- **Devnet vs. Mainnet Program IDs:** Switch `LAUNCHPAD_PROGRAM` to `DEVNET_PROGRAM_ID.LAUNCHPAD_PROGRAM` (and `CREATE_CPMM_POOL_PROGRAM` to `DEVNET_PROGRAM_ID.CREATE_CPMM_POOL_PROGRAM`) on devnet.
- **Devnet Pool Queries:** Raydium's HTTP API (`raydium.api.fetchPoolById`) does not index devnet pools—use `raydium.cpmm.getRpcPoolInfo` / on-chain RPC reads on devnet and immediately after mainnet pool creation.
- **`buyAmount` Validation:** Pass a non-zero `BN` (e.g., `new BN(1000)`) for `buyAmount` even when `createOnly: true` to avoid SDK input-validation errors.
- **Compute Budget:** Always attach `computeBudgetConfig` (`units: 600000` + priority `microLamports`) on mainnet to prevent transaction drops during launch.
