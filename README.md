# AI IP Purity Index

**Open, weekly-updated IP reputation, blacklist taint, and AI-readiness benchmarks across 147,635 real tested IPs and 27 Cloud & VPS providers.**

[![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)](LICENSE)
[![IPs Analyzed](https://img.shields.io/badge/IPs%20Analyzed-147%2C635-0ea5e9)](data/index.json)
[![Providers](https://img.shields.io/badge/Cloud%20%26%20VPS%20Providers-27-14b8a6)](#cloud-edge--vps-provider-benchmark)
[![Updated](https://img.shields.io/badge/Updated-2026--12--20-64748b)](data/index.json)
[![Hosted MCP](https://img.shields.io/badge/Hosted%20MCP-ipure.dev%2Fen%2Fmcp-2dd4bf)](https://ipure.dev/en/mcp)
[![YouTube 66s Walkthrough](https://img.shields.io/badge/YouTube-66s%20Walkthrough-ff0000?logo=youtube&logoColor=white)](https://www.youtube.com/watch?v=K6WmMw1ZGqE)

> **Live Tools Powered by This Corpus:**
> [Check Your IP Live](https://ipure.dev/en?utm_source=github) · [Batch Proxy / VPS CSV Cleaner](https://ipure.dev/en/batch) · [Hosted MCP for Claude / Cursor / Agents](https://ipure.dev/en/mcp) · [IPure Agent Skills](https://github.com/milesqi88/ipure-skills) · [API & Watchlist Monitoring](https://ipure.dev/en/pricing)

[![Would You Use a 58/100 IP for ChatGPT? | IPure in 66 Seconds](https://img.youtube.com/vi/K6WmMw1ZGqE/maxresdefault.jpg)](https://www.youtube.com/watch?v=K6WmMw1ZGqE)

> Watch the 66-second walkthrough on [YouTube](https://www.youtube.com/watch?v=K6WmMw1ZGqE) · Try a live sample report at [ipure.dev/en](https://ipure.dev/en?utm_source=github)

---

## Why This Index Exists

Developers deploying AI browser agents, scrapers, self-hosted VPNs, and regional VPS nodes keep hitting the same opaque wall: *ChatGPT/Claude CAPTCHA loops, 403 blocks, shadowbans, and silent SMTP drops*.

Most IP checkers collapse everything into a single mystery fraud score. **AI IP Purity Index** publishes open, reproducible aggregates from [IPure](https://ipure.dev/en) that separate **datacenter classification** from **actual behavioral abuse taint** (DNSBL hits, confirmed abuse reports, Tor/honeypot history)—with **zero user or residential IP addresses ever exposed**.

---

## Key Findings (Snapshot: 2026-12-20)

1. **Datacenter penalty ≠ abuse taint (the AWS vs. Azure gap):**
   **AWS** (12,093 hosting IPs, median **30/100**) and **Microsoft Azure** (1,572 hosting IPs, median **32/100**) sit at almost the exact same baseline because both are flagged as cloud ranges—yet **AWS has only 6.0% behavioral blacklist/abuse taint vs. 47.3% on Azure** (nearly 8× higher).
2. **Nearly half of tested IPs on high-VPN-density networks carry active abuse records:**
   **M247** (49.5% tainted), **Microsoft Azure** (47.3%), **DigitalOcean** (31.1%), and **Cloudflare** (28.2%) show substantially higher behavioral taint than **BandwagonHost** (2.1%), **Vultr** (5.6%), or **AWS** (6.0%).
3. **Clean abuse record doesn't guarantee native geolocation:**
   **BandwagonHost** has the lowest blacklist/abuse rate in the entire index (**2.1%**), yet only **5.0% native IP** alignment (meaning 95%+ are cross-border announced ranges). In contrast, **Hetzner** delivers **94.4% native IP** with a **48** median score.
4. **0% of major hyperscaler IPs reach "zero-friction" (`>=70`) on AI frontends:**
   Across **68,472 datacenter IPs** (median purity **43**, avg **41.4**), clean nodes top out at **Fair / Usable (`>=50`)**—meaning usable for ChatGPT/Claude with occasional verification. Consumer networks (**Residential** avg **92.0**, **Mobile** avg **96.5**) maintain a **100** median purity and **98–99%** AI readiness.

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
| **AWS** | Cloud | `AS16509` | 12,093 | **30** | 32.5 | 6.0% | 18.4% | 94.2% | 94.0% | 95.8% |
| **Cloudflare**<br/><sub>Includes Cloudflare WARP exits, Workers egress, and edge infrastructure</sub> | Edge/CDN | `AS13335` | 3,740 | **38** | 38.4 | 28.2% | 30.8% | 70.4% | 71.5% | 74.8% |
| **Linode (Akamai)**<br/><sub>Akamai Connected Cloud</sub> | VPS | `AS63949` | 3,020 | **34** | 31.5 | 24.5% | 47.0% | 74.6% | 74.8% | 77.5% |
| **Tencent Cloud**<br/><sub>Includes international and mainland China regions</sub> | Cloud | `AS132203` | 2,045 | **51** | 40.1 | 36.4% | 95.2% | 61.8% | 63.7% | 66.8% |
| **Oracle Cloud** | Cloud | `AS31898` | 1,971 | **32** | 31.1 | 12.6% | 28.8% | 87.3% | 87.3% | 88.6% |
| **ColoCrossing**<br/><sub>Shared ranges used by RackNerd and other budget VPS hosts</sub> | VPS | `AS36352` | 1,623 | **48** | 47.4 | 17.4% | 92.9% | 82.4% | 82.7% | 85.0% |
| **Microsoft Azure**<br/><sub>Microsoft ranges, including Azure and Microsoft services</sub> | Cloud | `AS8075` | 1,572 | **32** | 28.2 | 47.3% | 37.8% | 52.6% | 54.5% | 53.7% |
| **Alibaba Cloud**<br/><sub>Includes international and mainland China regions</sub> | Cloud | `AS45102` | 1,564 | **42** | 40.5 | 20.9% | 55.7% | 73.3% | 79.2% | 82.2% |
| **DigitalOcean** | VPS | `AS14061` | 1,486 | **38** | 35.3 | 31.1% | 67.0% | 68.7% | 68.9% | 75.2% |
| **Vultr** | VPS | `AS20473` | 1,477 | **42** | 40.5 | 5.6% | 55.1% | 94.1% | 94.2% | 97.2% |
| **Datacamp / CDN77** | VPS | `AS212238` | 1,260 | **42** | 39.9 | 42.3% | 65.5% | 48.4% | 49.4% | 64.8% |
| **DMIT** | VPS | `AS906` | 1,240 | **48** | 47.8 | 2.5% | 82.7% | 96.7% | 96.7% | 97.3% |
| **BandwagonHost**<br/><sub>IT7 Networks ranges</sub> | VPS | `AS25820` | 1,102 | **38** | 38.9 | 2.1% | 5.0% | 97.9% | 97.9% | 99.1% |
| **Akile** | VPS | `AS61112` | 1,044 | **62** | 62.1 | 7.1% | 51.0% | 94.6% | 95.5% | 96.1% |
| **Gcore** | VPS | `AS199524` | 1,038 | **45** | 42.7 | 23.6% | 78.0% | 77.3% | 76.6% | 82.1% |
| **OVHcloud** | VPS | `AS16276` | 1,011 | **46** | 41.7 | 35.7% | 89.1% | 63.7% | 64.4% | 68.2% |
| **BAGE** | VPS | `AS63150` | 859 | **50** | 50.2 | 5.8% | 94.5% | 94.9% | 94.4% | 96.3% |
| **Google Cloud** | Cloud | `AS396982` | 824 | **39** | 36.5 | 18.8% | 33.3% | 80.7% | 81.2% | 84.8% |
| **M247**<br/><sub>Widely used by commercial VPN and proxy providers</sub> | VPS | `AS9009` | 766 | **38** | 34.2 | 49.5% | 70.4% | 42.5% | 44.0% | 57.8% |
| **Zenlayer** | VPS | `AS21859` | 576 | **44** | 42.0 | 15.3% | 61.1% | 82.6% | 83.9% | 86.8% |
| **Leaseweb** | VPS | `AS59253` | 481 | **48** | 48.5 | 18.1% | 95.2% | 81.7% | 83.2% | 85.7% |
| **Hetzner** | VPS | `AS24940` | 284 | **48** | 46.9 | 22.5% | 94.4% | 77.1% | 77.1% | 83.1% |
| **Scaleway** | VPS | `AS12876` | 273 | **45** | 42.7 | 33.7% | 97.1% | 66.3% | 66.3% | 72.2% |
| **Contabo** | VPS | `AS141995` | 267 | **38** | 37.9 | 21.0% | 27.3% | 78.7% | 79.4% | 82.0% |
| **xTom** | VPS | `AS3258` | 240 | **58** | 52.7 | 2.9% | 91.3% | 96.3% | 96.3% | 97.1% |
| **Kirino** | VPS | `AS41378` | 198 | **47** | 43.5 | 28.8% | 69.7% | 76.4% | 71.2% | 75.3% |
| **netcup** | VPS | `AS197540` | 115 | **54** | 50.0 | 20.9% | 98.3% | 79.1% | 80.0% | 84.3% |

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
| **Datacenter / Hosting** | 68,472 (46.4%) | **43** | 41.4 | 29–55 | 20.5% | 79.2% | 79.9% |
| **Business Broadband** | 46,961 (31.8%) | **100** | 90.9 | 91–100 | 13.7% | 99.3% | 99.1% |
| **Residential ISP** | 14,679 (9.9%) | **100** | 92.0 | 99–100 | 19.6% | 98.1% | 98.1% |
| **Mobile Carrier** | 16,871 (11.4%) | **100** | 96.5 | 100–100 | 9.3% | 99.1% | 99.4% |

---

## Top Hosting ASNs (Minimum 100 Samples)

Full 30-ASN table available in [`data/top-asns.csv`](data/top-asns.csv) and [`data/index.json`](data/index.json).

| # | ASN | Official ASN Name | Samples | Median | Avg | Blacklist / Abuse | Native IP | AI Usable |
|---:|---|---|---:|---:|---:|---:|---:|---:|
| 1 | `AS16509` | AMAZON-02 - Amazon.com, Inc., US | 11,700 | **30** | 32.1 | 5.5% | 15.7% | 94.8% |
| 2 | `AS13335` | CLOUDFLARENET - Cloudflare, Inc., US | 3,740 | **38** | 38.4 | 28.2% | 30.8% | 70.4% |
| 3 | `AS63949` | AKAMAI-LINODE-AP - Akamai Connected Cloud, SG | 3,020 | **34** | 31.5 | 24.5% | 47.0% | 74.6% |
| 4 | `AS38136` | AKARI-NETWORKS-AS-AP - Akari Networks, HK | 2,054 | **46** | 40.8 | 31.9% | 95.8% | 68.1% |
| 5 | `AS31898` | ORACLE-BMC-31898 - Oracle Corporation, US | 1,971 | **32** | 31.1 | 12.6% | 28.8% | 87.3% |
| 6 | `AS36352` | AS-COLOCROSSING - HostPapa, US | 1,623 | **48** | 47.4 | 17.4% | 92.9% | 82.4% |
| 7 | `AS132203` | TENCENT-NET-AP-CN - Tencent Building, Kejizhongyi Avenue, CN | 1,616 | **51** | 38.9 | 36.3% | 94.0% | 61.8% |
| 8 | `AS8075` | MICROSOFT-CORP-MSN-AS-BLOCK - Microsoft Corporation, US | 1,572 | **32** | 28.2 | 47.3% | 37.8% | 52.6% |
| 9 | `AS14061` | DIGITALOCEAN-ASN - DigitalOcean, LLC, US | 1,486 | **38** | 35.3 | 31.1% | 67.0% | 68.7% |
| 10 | `AS20473` | AS-VULTR - The Constant Company, LLC, US | 1,477 | **42** | 40.5 | 5.6% | 55.1% | 94.1% |
| 11 | `AS212238` | CDNEXT - Datacamp Limited, GB | 1,260 | **42** | 39.9 | 42.3% | 65.5% | 48.4% |
| 12 | `AS906` | DMIT - DMIT Cloud Services, US | 1,240 | **48** | 47.8 | 2.5% | 82.7% | 96.7% |
| 13 | `AS25820` | IT7NET - IT7 Networks Inc, CA | 1,102 | **38** | 38.9 | 2.1% | 5.0% | 97.9% |
| 14 | `AS61112` | AkileCloud - AKILE LTD, GB | 1,044 | **62** | 62.1 | 7.1% | 51.0% | 94.6% |
| 15 | `AS45102` | ALIBABA-CN-NET - Alibaba (US) Technology Co., Ltd., CN | 1,042 | **38** | 34.8 | 21.3% | 33.7% | 73.3% |

<details>
<summary><strong>Show Ranks 16–30 Hosting ASNs</strong></summary>

| # | ASN | Official ASN Name | Samples | Median | Avg | Blacklist / Abuse | Native IP | AI Usable |
|---:|---|---|---:|---:|---:|---:|---:|---:|
| 16 | `AS199524` | GCORE - G-Core Labs S.A., LU | 1,038 | **45** | 42.7 | 23.6% | 78.0% | 77.3% |
| 17 | `AS16276` | OVH - OVH SAS, FR | 1,011 | **46** | 41.7 | 35.7% | 89.1% | 63.7% |
| 18 | `AS138997` | EDCL-AS-AP - Eons Data Communications Limited, HK | 964 | **58** | 64.0 | 8.6% | 50.4% | 94.2% |
| 19 | `AS63150` | BAGE - BAGE CLOUD LLC, US | 859 | **50** | 50.2 | 5.8% | 94.5% | 94.9% |
| 20 | `AS396982` | GOOGLE-CLOUD-PLATFORM - Google LLC, US | 824 | **39** | 36.5 | 18.8% | 33.3% | 80.7% |
| 21 | `AS9009` | M247 - M247 Europe SRL, RO | 766 | **38** | 34.2 | 49.5% | 70.4% | 42.5% |
| 22 | `AS46997` | NATOLAB - Black Mesa Corporation, US | 699 | **58** | 53.2 | 11.9% | 92.6% | 88.1% |
| 23 | `AS401243` | KOMI-NET - Komi LLC, US | 693 | **42** | 39.6 | 14.1% | 66.8% | 87.9% |
| 24 | `AS54600` | PEG-SV - PEG TECH INC, US | 608 | **53** | 52.0 | 4.1% | 91.4% | 96.2% |
| 25 | `AS63023` | AS-GLOBALTELEHOST - GTHost, US | 603 | **58** | 46.9 | 26.0% | 78.1% | 73.0% |
| 26 | `AS30058` | FDCSERVERS - FDCservers.net, US | 584 | **38** | 36.8 | 23.5% | 31.8% | 76.4% |
| 27 | `AS37963` | ALIBABA-CN-NET - Hangzhou Alibaba Advertising Co.,Ltd., CN | 522 | **59** | 52.0 | 20.1% | 99.6% | — |
| 28 | `AS51847` | NEAROUTE - Nearoute Limited, HK | 430 | **37** | 35.9 | 27.4% | 54.4% | 74.1% |
| 29 | `AS45090` | TENCENT-NET-AP - Shenzhen Tencent Computer Systems Company Limited, CN | 429 | **55** | 44.6 | 36.6% | 99.8% | — |
| 30 | `AS60068` | CDN77 - Datacamp Limited, GB | 429 | **52** | 45.1 | 47.6% | 98.1% | 50.7% |

</details>

---

## Curated Public DNS Infrastructure Baselines

These are **explicitly authorized, well-known public DNS resolvers** published strictly as network-reputation baselines (scenario scores are N/A because no user browses through `8.8.8.8` or `1.1.1.1`). Full 28-resolver list is in [`data/index.json`](data/index.json).

| Public Resolver IP | Service | ASN | Purity Score | Level |
|---|---|---|---:|---|
| [`8.8.8.8`](https://ipure.dev/en/ip/8.8.8.8) | Google Public DNS (Primary) | `AS15169` | **68/100** | suspicious |
| [`8.8.4.4`](https://ipure.dev/en/ip/8.8.4.4) | Google Public DNS (Secondary) | `AS15169` | **93/100** | clean |
| [`1.1.1.1`](https://ipure.dev/en/ip/1.1.1.1) | Cloudflare DNS (Primary) | `AS13335` | **89/100** | clean |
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
