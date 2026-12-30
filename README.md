# Home Party Doc

Official Agent & RUA baseline integration documentation site for **HomeParty** (`agent-lowlevel-v2`: Unitree G1 & Roboparty RP1 + BrainCo Revo2 Touch + 3-Camera RGB-D + KV Observation Pairing).

Built with [Next.js](https://nextjs.org/) and [Fumadocs](https://fumadocs.dev/), matching the architecture and format of RoboRSIBench's documentation site.

## Pages

1. **接入须知 (`content/docs/zh/index.mdx`)**: Pure low-level zero-privilege protocol, complete inventory of integrated Track 1 (Coding Agents) & Track 2 (RUA) baselines, `HardwareConfig` (`g1-revo2-3cam` / `rp1-revo2-3cam`), and RoboRSIBench-style KV observation pairing (`AgentObsConfig`).
2. **RAX (`content/docs/zh/rax.mdx`)**: Deep-dive integration guide for `robot-agent-exploration/rax` over HomeParty's `HumanoidBackend`, in-process `Gateway` & `FormalMCP`, 3-camera RGB-D optical-to-RAX coordinate calibration, and 50 Hz `semantic40 -> ref50_chunk` BrainCo Revo2 Touch synergy mapping.

## Development & Static Build

```bash
npm ci
npm run dev
npm run build:pages
```
