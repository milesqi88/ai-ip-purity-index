# AI IP Purity Index

**Open, weekly-updated IP reputation, blacklist taint, and AI-readiness benchmarks across 144,131 real tested IPs and 27 Cloud & VPS providers.**

[![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)](LICENSE)
[![IPs Analyzed](https://img.shields.io/badge/IPs%20Analyzed-144%2C131-0ea5e9)](data/index.json)
[![Providers](https://img.shields.io/badge/Cloud%20%26%20VPS%20Providers-27-14b8a6)](#cloud-edge--vps-provider-benchmark)
[![Updated](https://img.shields.io/badge/Updated-2026--12--18-64748b)](data/index.json)
[![Hosted MCP](https://img.shields.io/badge/Hosted%20MCP-ipure.dev%2Fen%2Fmcp-2dd4bf)](https://ipure.dev/en/mcp)

> **Live Tools Powered by This Corpus:**
> [Check Your IP Live](https://ipure.dev/en) · [Batch Proxy / VPS CSV Cleaner](https://ipure.dev/en/batch) · [Hosted MCP for Claude / Cursor / Agents](https://ipure.dev/en/mcp) · [IPure Agent Skills](https://github.com/milesqi88/ipure-skills) · [API & Watchlist Monitoring](https://ipure.dev/en/pricing)

---

## Why This Index Exists

Developers deploying AI browser agents, scrapers, self-hosted VPNs, and regional VPS nodes keep hitting the same opaque wall: *ChatGPT/Claude CAPTCHA loops, 403 blocks, shadowbans, and silent SMTP drops*.

Most IP checkers collapse everything into a single mystery fraud score. **AI IP Purity Index** publishes open, reproducible aggregates from [IPure](https://ipure.dev/en) that separate **datacenter classification** from **actual behavioral abuse taint** (DNSBL hits, confirmed abuse reports, Tor/honeypot history)—with **zero user or residential IP addresses ever exposed**.

---

## Key Findings (Snapshot: 2026-12-18)

1. **Datacenter penalty ≠ abuse taint (the AWS vs. Azure gap):**
   **AWS** (11,784 hosting IPs) and **Microsoft Azure** (1,475 hosting IPs) have the **exact same median purity score (30/100)** because both are flagged as cloud ranges—yet **AWS has only 6.1% behavioral blacklist/abuse taint vs. 47.8% on Azure** (nearly 8× higher).
2. **Nearly half of tested IPs on high-VPN-density networks carry active abuse records:**
   **M247** (49.6% tainted), **Microsoft Azure** (47.8%), **DigitalOcean** (31.4%), and **Cloudflare** (29.5%) show substantially higher behavioral taint than **BandwagonHost** (2.1%), **Vultr** (5.6%), or **AWS** (6.1%).
3. **Clean abuse record doesn't guarantee native geolocation:**
   **BandwagonHost** has the lowest blacklist/abuse rate in the entire index (**2.1%**), yet only **4.9% native IP** alignment (meaning 95%+ are cross-border announced ranges). In contrast, **Hetzner** delivers **94.6% native IP** with a **48** median score.
4. **0% of major hyperscaler IPs reach "zero-friction" (`>=70`) on AI frontends:**
   Across **66,597 datacenter IPs** (median purity **43**, avg **41.3**), clean nodes top out at **Fair / Usable (`>=50`)**—meaning usable for ChatGPT/Claude with occasional verification. Consumer networks (**Residential** avg **92.0**, **Mobile** avg **96.4**) maintain a **100** median purity and **98–99%** AI readiness.

---

## Visual Overview

<p align="center">
  <img src="assets/provider-purity-chart.svg" alt="AI IP Purity Index — Cloud & VPS Benchmark" width="100%"/>
</p>

---

## Cloud, Edge & VPS Provider Benchmark

*Sorted by sample size (hosting IPs only, minimum `n >= 50`). Machine-readable exports: [`data/index.json`](data/index.json) · [`data/providers.csv`](data/providers.csv).*

| Provider | Type | Primary ASN | Samples | Median Purity | Avg Purity | Blacklist / Abuse | Native IP | AI Usable (ChatGPT/Claude) | Streaming Usable (TikTok/Netflix) | SMTP Email Usable |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **AWS** | Cloud | `AS16509` | 11,784 | **30** | 32.3 | 6.1% | 18.6% | 94.2% | 94.0% | 95.8% |
| **Cloudflare**<br/><sub>Includes Cloudflare WARP exits, Workers egress, and edge infrastructure</sub> | Edge/CDN | `AS13335` | 3,493 | **38** | 38.6 | 29.5% | 30.8% | 69.0% | 70.2% | 73.7% |
| **Linode (Akamai)**<br/><sub>Akamai Connected Cloud</sub> | VPS | `AS63949` | 2,820 | **34** | 31.1 | 24.8% | 44.9% | 74.4% | 74.6% | 77.1% |
| **Tencent Cloud**<br/><sub>Includes international and mainland China regions</sub> | Cloud | `AS132203` | 2,028 | **51** | 39.9 | 36.7% | 95.2% | 61.5% | 63.4% | 66.5% |
| **Oracle Cloud** | Cloud | `AS31898` | 1,928 | **32** | 30.9 | 12.7% | 28.6% | 87.3% | 87.3% | 88.5% |
| **ColoCrossing**<br/><sub>Shared ranges used by RackNerd and other budget VPS hosts</sub> | VPS | `AS36352` | 1,598 | **48** | 47.4 | 17.3% | 92.7% | 82.5% | 82.7% | 85.0% |
| **Alibaba Cloud**<br/><sub>Includes international and mainland China regions</sub> | Cloud | `AS45102` | 1,522 | **42** | 40.3 | 21.4% | 56.0% | 72.6% | 78.6% | 81.8% |
| **Microsoft Azure**<br/><sub>Microsoft ranges, including Azure and Microsoft services</sub> | Cloud | `AS8075` | 1,475 | **30** | 27.9 | 47.8% | 39.0% | 52.4% | 53.9% | 53.2% |
| **DigitalOcean** | VPS | `AS14061` | 1,456 | **38** | 35.0 | 31.4% | 66.7% | 68.4% | 68.6% | 74.9% |
| **Vultr** | VPS | `AS20473` | 1,445 | **42** | 40.4 | 5.6% | 55.3% | 94.1% | 94.1% | 97.2% |
| **Datacamp / CDN77** | VPS | `AS212238` | 1,231 | **42** | 39.9 | 42.3% | 65.6% | 48.2% | 49.1% | 64.8% |
| **DMIT** | VPS | `AS906` | 1,220 | **48** | 47.8 | 2.6% | 82.3% | 96.6% | 96.6% | 97.2% |
| **BandwagonHost**<br/><sub>IT7 Networks ranges</sub> | VPS | `AS25820` | 1,093 | **38** | 38.9 | 2.1% | 4.9% | 97.9% | 97.9% | 99.1% |
| **Akile** | VPS | `AS61112` | 1,029 | **62** | 62.2 | 7.1% | 51.6% | 94.6% | 95.4% | 96.0% |
| **Gcore** | VPS | `AS199524` | 1,014 | **45** | 42.4 | 23.8% | 78.2% | 76.9% | 76.4% | 81.9% |
| **OVHcloud** | VPS | `AS16276` | 993 | **46** | 41.5 | 35.9% | 89.7% | 63.6% | 63.9% | 67.9% |
| **BAGE** | VPS | `AS63150` | 841 | **50** | 50.0 | 5.8% | 94.5% | 94.9% | 94.4% | 96.2% |
| **Google Cloud** | Cloud | `AS396982` | 805 | **39** | 36.4 | 19.0% | 33.7% | 80.5% | 81.0% | 84.6% |
| **M247**<br/><sub>Widely used by commercial VPN and proxy providers</sub> | VPS | `AS9009` | 758 | **38** | 34.1 | 49.6% | 70.2% | 42.6% | 43.9% | 57.8% |
| **Zenlayer** | VPS | `AS21859` | 566 | **44** | 41.9 | 14.7% | 60.2% | 83.2% | 84.1% | 87.5% |
| **Leaseweb** | VPS | `AS59253` | 471 | **48** | 48.6 | 17.4% | 95.1% | 82.4% | 83.7% | 85.8% |
| **Hetzner** | VPS | `AS24940` | 280 | **48** | 46.8 | 22.9% | 94.6% | 76.8% | 76.8% | 82.9% |
| **Scaleway** | VPS | `AS12876` | 272 | **45** | 42.6 | 33.8% | 97.1% | 66.2% | 66.2% | 72.1% |
| **Contabo** | VPS | `AS141995` | 260 | **38** | 37.5 | 21.2% | 26.5% | 78.5% | 78.8% | 81.9% |
| **xTom** | VPS | `AS3258` | 240 | **58** | 52.7 | 2.9% | 91.3% | 96.3% | 96.3% | 97.1% |
| **Kirino** | VPS | `AS41378` | 194 | **48** | 43.8 | 27.8% | 69.1% | 77.2% | 72.2% | 76.3% |
| **netcup** | VPS | `AS197540` | 113 | **54** | 50.4 | 20.4% | 99.1% | 79.6% | 80.5% | 85.8% |

> **Reading the columns:**
> - **Median / Avg Purity (`0–100`)**: Higher is cleaner. Datacenter IPs typically sit in the `30–55` range due to cloud/hosting profile penalties.
> - **Blacklist / Abuse**: Share of IPs with at least one *behavioral* red flag (public DNSBL hit, confirmed abuse report, Tor exit, or honeypot activity). This is the hardest signal to recover from.
> - **Native IP**: Share where the RIR registration country matches the observed deployment country (crucial for geo-strict services like TikTok/Netflix/Steam).
> - **AI Usable (`>=50`)**: Share of non-restricted-region IPs scoring Fair or better for ChatGPT / Claude / Gemini (no hard behavioral block; may still see occasional verification on datacenter ranges). See [`METHODOLOGY.md`](METHODOLOGY.md) for full weights.

---

## Datacenter vs. Consumer Networks

<p align="center">
  <img src="assets/network-types-chart.svg" alt="Datacenter vs Consumer Network IP Purity" width="100%"/>
</p>

| Network Type | Samples (% of Corpus) | Median Purity | Avg Purity | IQR (P25–P75) | Blacklist / Abuse | AI Usable (Eligible) | Streaming Usable |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Datacenter / Hosting** | 66,597 (46.2%) | **43** | 41.3 | 29–55 | 20.6% | 79.0% | 79.7% |
| **Business Broadband** | 46,106 (32.0%) | **100** | 90.9 | 90–100 | 13.7% | 99.3% | 99.1% |
| **Residential ISP** | 14,299 (9.9%) | **100** | 92.0 | 99–100 | 19.6% | 98.1% | 98.0% |
| **Mobile Carrier** | 16,470 (11.4%) | **100** | 96.4 | 100–100 | 9.4% | 99.1% | 99.4% |

---

## Top Hosting ASNs (Minimum 100 Samples)

Full 30-ASN table available in [`data/top-asns.csv`](data/top-asns.csv) and [`data/index.json`](data/index.json).

| # | ASN | Official ASN Name | Samples | Median | Avg | Blacklist / Abuse | Native IP | AI Usable |
|---:|---|---|---:|---:|---:|---:|---:|---:|
| 1 | `AS16509` | AMAZON-02 - Amazon.com, Inc., US | 11,395 | **30** | 32.0 | 5.5% | 15.8% | 94.8% |
| 2 | `AS13335` | CLOUDFLARENET - Cloudflare, Inc., US | 3,493 | **38** | 38.6 | 29.5% | 30.8% | 69.0% |
| 3 | `AS63949` | AKAMAI-LINODE-AP - Akamai Connected Cloud, SG | 2,820 | **34** | 31.1 | 24.8% | 44.9% | 74.4% |
| 4 | `AS38136` | AKARI-NETWORKS-AS-AP - Akari Networks, HK | 2,022 | **46** | 40.8 | 32.0% | 95.8% | 68.0% |
| 5 | `AS31898` | ORACLE-BMC-31898 - Oracle Corporation, US | 1,928 | **32** | 30.9 | 12.7% | 28.6% | 87.3% |
| 6 | `AS132203` | TENCENT-NET-AP-CN - Tencent Building, Kejizhongyi Avenue, CN | 1,605 | **50** | 38.7 | 36.6% | 94.0% | 61.5% |
| 7 | `AS36352` | AS-COLOCROSSING - HostPapa, US | 1,598 | **48** | 47.4 | 17.3% | 92.7% | 82.5% |
| 8 | `AS8075` | MICROSOFT-CORP-MSN-AS-BLOCK - Microsoft Corporation, US | 1,475 | **30** | 27.9 | 47.8% | 39.0% | 52.4% |
| 9 | `AS14061` | DIGITALOCEAN-ASN - DigitalOcean, LLC, US | 1,456 | **38** | 35.0 | 31.4% | 66.7% | 68.4% |
| 10 | `AS20473` | AS-VULTR - The Constant Company, LLC, US | 1,445 | **42** | 40.4 | 5.6% | 55.3% | 94.1% |
| 11 | `AS212238` | CDNEXT - Datacamp Limited, GB | 1,231 | **42** | 39.9 | 42.3% | 65.6% | 48.2% |
| 12 | `AS906` | DMIT - DMIT Cloud Services, US | 1,220 | **48** | 47.8 | 2.6% | 82.3% | 96.6% |
| 13 | `AS25820` | IT7NET - IT7 Networks Inc, CA | 1,093 | **38** | 38.9 | 2.1% | 4.9% | 97.9% |
| 14 | `AS61112` | AkileCloud - AKILE LTD, GB | 1,029 | **62** | 62.2 | 7.1% | 51.6% | 94.6% |
| 15 | `AS199524` | GCORE - G-Core Labs S.A., LU | 1,014 | **45** | 42.4 | 23.8% | 78.2% | 76.9% |

<details>
<summary><strong>Show Ranks 16–30 Hosting ASNs</strong></summary>

| # | ASN | Official ASN Name | Samples | Median | Avg | Blacklist / Abuse | Native IP | AI Usable |
|---:|---|---|---:|---:|---:|---:|---:|---:|
| 16 | `AS45102` | ALIBABA-CN-NET - Alibaba (US) Technology Co., Ltd., CN | 1,003 | **38** | 34.2 | 22.0% | 33.4% | 72.6% |
| 17 | `AS16276` | OVH - OVH SAS, FR | 993 | **46** | 41.5 | 35.9% | 89.7% | 63.6% |
| 18 | `AS138997` | EDCL-AS-AP - Eons Data Communications Limited, HK | 944 | **58** | 64.2 | 8.6% | 50.7% | 94.1% |
| 19 | `AS63150` | BAGE - BAGE CLOUD LLC, US | 841 | **50** | 50.0 | 5.8% | 94.5% | 94.9% |
| 20 | `AS396982` | GOOGLE-CLOUD-PLATFORM - Google LLC, US | 805 | **39** | 36.4 | 19.0% | 33.7% | 80.5% |
| 21 | `AS9009` | M247 - M247 Europe SRL, RO | 758 | **38** | 34.1 | 49.6% | 70.2% | 42.6% |
| 22 | `AS401243` | KOMI-NET - Komi LLC, US | 687 | **42** | 39.8 | 13.5% | 66.8% | 88.5% |
| 23 | `AS46997` | NATOLAB - Black Mesa Corporation, US | 650 | **58** | 52.3 | 12.8% | 91.7% | 87.2% |
| 24 | `AS54600` | PEG-SV - PEG TECH INC, US | 594 | **54** | 52.2 | 4.2% | 91.2% | 96.1% |
| 25 | `AS63023` | AS-GLOBALTELEHOST - GTHost, US | 593 | **58** | 46.7 | 26.5% | 77.9% | 72.5% |
| 26 | `AS30058` | FDCSERVERS - FDCservers.net, US | 565 | **38** | 36.5 | 23.7% | 31.3% | 76.1% |
| 27 | `AS37963` | ALIBABA-CN-NET - Hangzhou Alibaba Advertising Co.,Ltd., CN | 519 | **59** | 52.0 | 20.2% | 99.6% | — |
| 28 | `AS45090` | TENCENT-NET-AP - Shenzhen Tencent Computer Systems Company Limited, CN | 423 | **55** | 44.3 | 37.1% | 99.8% | — |
| 29 | `AS60068` | CDN77 - Datacamp Limited, GB | 423 | **52** | 45.1 | 48.0% | 98.1% | 50.5% |
| 30 | `AS51847` | NEAROUTE - Nearoute Limited, HK | 416 | **36** | 35.4 | 27.9% | 54.1% | 73.9% |

</details>

---

## Curated Public DNS Infrastructure Baselines

These are **explicitly authorized, well-known public DNS resolvers** published strictly as network-reputation baselines (scenario scores are N/A because no user browses through `8.8.8.8` or `1.1.1.1`). Full 28-resolver list is in [`data/index.json`](data/index.json).

| Public Resolver IP | Service | ASN | Purity Score | Level |
|---|---|---|---:|---|
| [`8.8.8.8`](https://ipure.dev/en/ip/8.8.8.8) | Google Public DNS (Primary) | `AS15169` | **68/100** | suspicious |
| [`8.8.4.4`](https://ipure.dev/en/ip/8.8.4.4) | Google Public DNS (Secondary) | `AS15169` | **93/100** | clean |
| [`1.1.1.1`](https://ipure.dev/en/ip/1.1.1.1) | Cloudflare DNS (Primary) | `AS13335` | **86/100** | clean |
| [`1.0.0.1`](https://ipure.dev/en/ip/1.0.0.1) | Cloudflare DNS (Secondary) | `AS13335` | **86/100** | clean |
| [`9.9.9.9`](https://ipure.dev/en/ip/9.9.9.9) | Quad9 (Primary) | `AS19281` | **89/100** | clean |
| [`149.112.112.112`](https://ipure.dev/en/ip/149.112.112.112) | Quad9 (Secondary) | `AS19281` | **93/100** | clean |
| [`208.67.222.222`](https://ipure.dev/en/ip/208.67.222.222) | OpenDNS (Primary) | `AS36692` | **93/100** | clean |
| [`208.67.220.220`](https://ipure.dev/en/ip/208.67.220.220) | OpenDNS (Secondary) | `AS36692` | **93/100** | clean |
| [`94.140.14.14`](https://ipure.dev/en/ip/94.140.14.14) | AdGuard DNS (Primary) | `AS212772` | **68/100** | suspicious |
| [`94.140.15.15`](https://ipure.dev/en/ip/94.140.15.15) | AdGuard DNS (Secondary) | `AS212772` | **74/100** | neutral |
| [`185.228.168.9`](https://ipure.dev/en/ip/185.228.168.9) | CleanBrowsing | `AS205157` | **78/100** | neutral |
| [`76.76.2.0`](https://ipure.dev/en/ip/76.76.2.0) | Control D | `AS398962` | **59/100** | suspicious |
| [`45.90.28.0`](https://ipure.dev/en/ip/45.90.28.0) | NextDNS | `AS34939` | **73/100** | neutral |
| [`194.242.2.2`](https://ipure.dev/en/ip/194.242.2.2) | Mullvad DNS | `AS57138` | **45/100** | risky |

---

## Use This Data in Your Agent or Pipeline

### 1. Filter Providers Locally (Zero Dependencies)

```bash
python3 examples/query_index.py --max-taint 15 --min-native 50
```

### 2. Check Any Specific IP via IPure JSON API

You buy **one IP**, not a provider's average—always check the exact IP you get before putting it into production:

```bash
curl -s "https://ipure.dev/api/v1/ip/8.8.8.8?lang=en" | jq '{ip: .data.ip, purity: .data.risk.purity, ai: (.data.scenarios[] | select(.id=="ai") | {score, level})}'
```

- **Interactive Web Checker (Free):** [https://ipure.dev/en](https://ipure.dev/en)
- **Batch Clean 200–500 Proxy / VPS IPs & Export CSV:** [https://ipure.dev/en/batch](https://ipure.dev/en/batch)
- **Daily Blacklist Watchlist Alerts (Webhook / Email):** [https://ipure.dev/en/dashboard](https://ipure.dev/en/dashboard)

### 3. Give Claude / Cursor / AI Agents Live IP Checks via Hosted MCP

Add IPure's Hosted MCP server ([docs & instant free API key](https://ipure.dev/en/mcp)):

```json
{
  "mcpServers": {
    "ipure": {
      "url": "https://ipure.dev/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_IPURE_API_KEY"
      }
    }
  }
}
```

Using Claude Code, Codex, or OpenClaw? Install the official agent skill bundle at **[milesqi88/ipure-skills](https://github.com/milesqi88/ipure-skills)**.

---

## Methodology, Bias Disclosure & Privacy

- **Selection Bias:** Data comes from real IPs checked by IPure users and agents (skewing toward VPS, proxy, and developer egress ranges), not a random internet scan. Treat these figures as empirical priors, not universal rankings.
- **Privacy First:** **Zero** user query logs, residential IPs, mobile IPs, or customer SWIP records are ever exported. Providers require `n >= 50` and standalone ASNs require `n >= 100`. Every weekly export passes an automated IPv4 literal guard verifying that only the 28 curated public DNS resolvers appear as individual IPs.
- **Full Details & BibTeX Citation:** Read [`METHODOLOGY.md`](METHODOLOGY.md).

---

## License

MIT © [Miles Qi](https://github.com/milesqi88) · Built with data from [IPure](https://ipure.dev/en).
