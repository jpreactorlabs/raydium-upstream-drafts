# Raydium Q1 Upstream Default Distribution (Drafts for Eng Review)

Drafted starting points for the 4 low-lift Q1 distribution items in the **Q1 Engineering Proposal**. Treat all code as initial drafts to devnet-verify and adjust before opening upstream PRs.

## Priority Order & Review Guide

| Priority | Folder | Target Destination | What's Needed |
| :--- | :--- | :--- | :--- |
| **P1** | `01-solana-mcp/` | `solana-foundation/solana-mcp` (`ingestion/sources.yaml`) | 5-min check/PR to index our existing `docs.raydium.io/llms.txt` in `mcp.solana.com`. |
| **P2** | `02-raydium-skill/` | `raydium-io/raydium-skills` -> `skills.sh` + `solana-foundation/awesome-solana-ai` | Verify SDK v2 signatures in `SKILL.md`, publish under `raydium-io`, and PR to replace the outdated third-party listing on `solana.com/skills`. |
| **P3** | `03-solana-cli-template/` | `solana-foundation/templates` (`community/`) | Devnet-test `launchlab.ts` & `cpmm-token2022.ts` and submit PR to claim the neutral launchpad slot in `create-solana-dapp`. |
| **P4** | `04-reference-starters/` | `raydium-io` GitHub | Quick devnet sanity-check on both full starter repos (`launchlab-graduation-starter` & `token2022-cpmm-starter`). |
