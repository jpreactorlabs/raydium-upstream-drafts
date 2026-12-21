# P2: First-Party Raydium LaunchLab Agent Skill (`SKILL.md`)

## Why Now
On `https://solana.com/skills` (Community Skills -> DeFi), Meteora (`MeteoraAg/meteora-invent`) and PumpFun both highlight bonding curves and token launches, while the existing third-party Raydium listing omits LaunchLab and hallucinates invalid SDK methods (`raydium.launchLab.createToken()`).

## Action
1. Sanity-check `skills/raydium-launchlab/SKILL.md` against latest `@raydium-io/raydium-sdk-v2`.
2. Publish under `raydium-io` (e.g., `raydium-io/raydium-skills` or inside `raydium-sdk-V2-demo`) so devs can run `npx skills add raydium-io/raydium-skills` (`skills.sh`).
3. Open a PR to `https://github.com/solana-foundation/awesome-solana-ai` (DeFi section) pointing the Raydium Skill to our first-party repo.
