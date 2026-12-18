# Methodology & Privacy Architecture

This document explains how the **AI IP Purity Index** aggregates, scores, and sanitizes data from [IPure](https://ipure.dev/en).

## 1. Sample Composition & Selection Bias

Every number in `data/index.json` is aggregated from real IPs tested on [ipure.dev](https://ipure.dev/en).

**Important disclosure:** These samples are **self-selected**, not a uniform random scan of the IPv4/IPv6 space. Users and AI agents tend to test IPs they are actively considering for VPS nodes, proxy exits, browser automation, scraping, or regional AI access. Because of this:

- Hosting/datacenter IPs make up ~46% of the corpus, far above their share of the consumer internet.
- Within any provider, popular developer regions (US-East, Tokyo, Singapore, Frankfurt, Los Angeles) are over-represented relative to unused allocations.
- **Treat provider aggregates as a prior, not a guarantee.** You deploy on one IP, not a provider's mean—always inspect the specific IP you receive before binding critical accounts or production agents to it.

## 2. Two Distinct Signals: Profile vs. Behavioral Taint

A common mistake in IP reputation tools is blending *"this IP belongs to a cloud datacenter"* with *"this IP was caught spamming, scanning, or attacking"* into a single opaque score.

IPure explicitly separates the two:

1. **Profile signals** — Datacenter/hosting classification, commercial VPN/proxy database flags, broadcast/non-native geolocation mismatch, exposed server ports.
2. **Behavioral taint (`blacklistAbusePct`)** — At least one concrete behavioral hit: public DNSBL/blocklist listing (e.g., Spamhaus), confirmed abuse reports (e.g., AbuseIPDB), Tor exit node status, or honeypot/attack records.

This distinction explains why **AWS** and **Microsoft Azure** can share the exact same median purity score (~30/100 due to datacenter classification) while having nearly an **8x gap in behavioral taint** (~6% vs. ~48%).

## 3. Purity Score & Scenario Readiness Weights

- **Purity Score (`0–100`, higher is cleaner):** Deducts weighted evidence points from `100`. Datacenter IPs typically cluster in the `30–55` range because hosting + proxy profile flags deduct points even with zero abuse history.
- **Scenario Weights:** Different platforms care about different signals. For example, ChatGPT/Claude heavily penalize datacenter and proxy exits but barely care about SMTP spam lists; email delivery is the exact opposite.

| Evidence Category | AI Services (`ChatGPT / Claude / Gemini`) | Streaming (`TikTok / Netflix / YouTube`) | Social (`X / Discord / Reddit`) | Email (`SMTP`) |
|---|---:|---:|---:|---:|
| Proxy / VPN | `2.0x` | `1.8x` | `2.0x` | `1.0x` |
| Hosting / Datacenter | `1.8x` | `1.4x` | `1.7x` | `0.4x` |
| Sharing / Multi-tenant | `1.2x` | `1.6x` | `1.6x` | `1.0x` |
| Blacklist (DNSBL) | `0.2x` | `0.2x` | `0.3x` | `2.5x` |
| Abuse / Attack Reports | `0.8x` | `1.0x` | `1.6x` | `1.8x` |
| Native Geo Alignment | `0.8x` | `2.0x` | `0.6x` | `0.3x` |
| Reverse DNS (`rDNS`) | `1.0x` | `1.0x` | `1.0x` | `1.5x` |

- **Weak-Evidence Floor (`50`):** When an IP has **no behavioral taint** (zero blocklist, abuse, Tor, or honeypot hits) and only weak single-source profile flags, its scenario score is floored at `50` (**Fair / Usable with occasional verification**). That is why `ai.usablePct` (`>= 50`) cleanly measures the share of non-restricted IPs without hard behavioral blocks, while `ai.goodPct` (`>= 70`) remains near `0%` for datacenter IPs (since strict AI frontends still treat cloud ranges differently from residential broadband).
- **AI Region Gate:** For the `ai` scenario, IPs geolocated in regions unsupported by OpenAI/Anthropic (`CN`, `HK`, `MO`, `RU`, `BY`, `KP`, `IR`, `SY`, `CU`, `AF`) are marked region-restricted and excluded from the `eligibleSamples` denominator so regional blocks are not conflated with IP reputation.

## 4. Strict Privacy Guarantees

This repository enforces IPure's privacy non-goals mechanically before every export:

1. **Minimum sample thresholds:** Providers require `>= 50` tested hosting IPs; standalone hosting ASNs require `>= 100` tested IPs.
2. **Zero user or residential IP literals:** No visitor query history, residential IP, mobile IP, customer SWIP string, or raw report payload ever leaves the database.
3. **Curated public infrastructure allowlist:** The only individual IPs included in `data/index.json` (`publicResolvers`) are 28 well-known public DNS resolvers (`8.8.8.8`, `1.1.1.1`, `9.9.9.9`, etc.) explicitly registered as public baselines.
4. **Automated post-serialization guard:** Every export runs an IPv4 regex audit over the final JSON payload and aborts with a non-zero exit code if any IP outside the 28-entry allowlist is detected.

## 5. Refresh Cadence

Aggregates are exported weekly from IPure's production corpus (`data/index.json`, CSVs, SVG charts, and `README.md` are regenerated deterministically from the same snapshot).

## 6. Citation

```bibtex
@misc{ipure_ai_ip_purity_index_2026,
  title        = {AI IP Purity Index: Cloud, VPS & ASN Reputation Benchmarks},
  author       = {Miles Qi and IPure},
  year         = {2026},
  howpublished = {\url{https://github.com/milesqi88/ai-ip-purity-index}},
  note         = {Aggregated from 140,000+ real IP checks on https://ipure.dev/en}
}
```
