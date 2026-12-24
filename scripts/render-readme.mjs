#!/usr/bin/env node
/**
 * Deterministic generator for ai-ip-purity-index.
 * Reads data/index.json and renders:
 *   - data/providers.csv
 *   - data/top-asns.csv
 *   - assets/provider-purity-chart.svg
 *   - assets/network-types-chart.svg
 *   - README.md
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const index = JSON.parse(readFileSync(join(ROOT, "data/index.json"), "utf8"));

const fmtInt = (n) => Number(n).toLocaleString("en-US");
const fmtPct = (n) => (n === null || n === undefined ? "—" : `${Number(n).toFixed(1)}%`);
const fmtNum = (n) => (n === null || n === undefined ? "—" : `${Number(n).toFixed(1)}`);
const escXml = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
const csvCell = (v) => {
  const s = v === null || v === undefined ? "" : String(v);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const dateIso = index.generatedAt.slice(0, 10);

// 1. Write CSVs
function writeCsvs() {
  const providerHeaders = [
    "slug",
    "name",
    "category",
    "main_asn",
    "asns",
    "sample_count",
    "median_purity",
    "avg_purity",
    "p25_purity",
    "p75_purity",
    "score_50_plus_pct",
    "blacklist_abuse_pct",
    "native_ip_pct",
    "vpn_flag_pct",
    "ai_eligible_samples",
    "ai_restricted_region_pct",
    "ai_usable_pct",
    "streaming_usable_pct",
    "social_usable_pct",
    "email_usable_pct",
  ];
  const providerRows = [providerHeaders.join(",")];
  for (const p of index.providers) {
    providerRows.push(
      [
        p.slug,
        p.name,
        p.category,
        p.mainAsn,
        p.asns.join(";"),
        p.sampleCount,
        p.medianPurity,
        p.avgPurity,
        p.p25Purity,
        p.p75Purity,
        p.score50PlusPct,
        p.blacklistAbusePct,
        p.nativeIpPct,
        p.vpnFlagPct,
        p.scenarios.ai.eligibleSamples,
        p.scenarios.ai.restrictedRegionPct,
        p.scenarios.ai.usablePct,
        p.scenarios.streaming.usablePct,
        p.scenarios.social.usablePct,
        p.scenarios.email.usablePct,
      ]
        .map(csvCell)
        .join(","),
    );
  }
  writeFileSync(join(ROOT, "data/providers.csv"), providerRows.join("\n") + "\n", "utf8");

  const asnHeaders = [
    "asn",
    "asn_name",
    "provider_slug",
    "sample_count",
    "median_purity",
    "avg_purity",
    "score_50_plus_pct",
    "blacklist_abuse_pct",
    "native_ip_pct",
    "ai_usable_pct",
    "streaming_usable_pct",
    "email_usable_pct",
  ];
  const asnRows = [asnHeaders.join(",")];
  for (const a of index.topHostingAsns) {
    asnRows.push(
      [
        a.asn,
        a.asnName,
        a.providerSlug || "",
        a.sampleCount,
        a.medianPurity,
        a.avgPurity,
        a.score50PlusPct,
        a.blacklistAbusePct,
        a.nativeIpPct,
        a.scenarios.ai.usablePct,
        a.scenarios.streaming.usablePct,
        a.scenarios.email.usablePct,
      ]
        .map(csvCell)
        .join(","),
    );
  }
  writeFileSync(join(ROOT, "data/top-asns.csv"), asnRows.join("\n") + "\n", "utf8");
}

// 2. Render Provider Comparison SVG Chart (18 global recognizable providers, cleanest -> most tainted)
function renderProviderChartSvg() {
  const featuredSlugs = [
    "aws",
    "google-cloud",
    "microsoft-azure",
    "oracle-cloud",
    "cloudflare",
    "alibaba-cloud",
    "tencent-cloud",
    "vultr",
    "digitalocean",
    "linode",
    "hetzner",
    "ovhcloud",
    "scaleway",
    "contabo",
    "leaseweb",
    "bandwagonhost",
    "dmit",
    "m247",
  ];
  const bySlug = new Map(index.providers.map((p) => [p.slug, p]));
  const rows = featuredSlugs
    .map((s) => bySlug.get(s))
    .filter(Boolean)
    .sort((a, b) => a.blacklistAbusePct - b.blacklistAbusePct || b.medianPurity - a.medianPurity);

  const width = 1200;
  const topPad = 148;
  const rowH = 34;
  const bottomPad = 62;
  const height = topPad + rows.length * rowH + bottomPad;

  const labelX = 36;
  const sampleX = 248;
  const medX = 330;
  const aiBarX = 415;
  const aiBarW = 300;
  const taintBarX = 815;
  const taintBarW = 285;

  const taintColor = (pct) => {
    if (pct <= 10) return "#34d399"; // emerald
    if (pct <= 25) return "#fbbf24"; // amber
    return "#fb7185"; // rose
  };

  const aiColor = (pct) => {
    if (pct >= 85) return "#2dd4bf"; // teal
    if (pct >= 65) return "#38bdf8"; // sky
    return "#f59e0b"; // amber
  };

  const lines = [];
  lines.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="AI IP Purity Index: Cloud and VPS Provider Benchmark">`);
  lines.push(`  <defs>`);
  lines.push(`    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">`);
  lines.push(`      <stop offset="0%" stop-color="#090d14"/>`);
  lines.push(`      <stop offset="100%" stop-color="#0f172a"/>`);
  lines.push(`    </linearGradient>`);
  lines.push(`    <style>`);
  lines.push(`      .sans { font-family: 'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif; }`);
  lines.push(`      .mono { font-family: 'JetBrains Mono', 'Cascadia Code', ui-monospace, SFMono-Regular, Menlo, monospace; }`);
  lines.push(`    </style>`);
  lines.push(`  </defs>`);

  // Background & border
  lines.push(`  <rect width="${width}" height="${height}" rx="16" fill="url(#bg)"/>`);
  lines.push(`  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="15" fill="none" stroke="#1e293b" stroke-width="1.5"/>`);

  // Header accent bar
  lines.push(`  <rect x="36" y="28" width="4" height="54" rx="2" fill="#2dd4bf"/>`);
  lines.push(`  <text x="52" y="47" class="sans" font-size="24" font-weight="700" fill="#f8fafc" letter-spacing="-0.3">AI IP Purity Index — Cloud &amp; VPS Benchmark</text>`);
  lines.push(`  <text x="52" y="74" class="sans" font-size="13.5" fill="#94a3b8">Aggregated from ${fmtInt(index.summary.totalIpsAnalyzed)} real IPs tested on IPure (${fmtInt(index.summary.hostingIpsAnalyzed)} datacenter IPs) • Sorted by lowest blacklist/abuse rate</text>`);

  // Pill badge top-right
  lines.push(`  <rect x="${width - 252}" y="30" width="216" height="32" rx="16" fill="#0f2928" stroke="#14b8a6" stroke-opacity="0.45"/>`);
  lines.push(`  <circle cx="${width - 234}" cy="46" r="4" fill="#2dd4bf"/>`);
  lines.push(`  <text x="${width - 222}" y="50.5" class="mono" font-size="12" font-weight="600" fill="#5eead4">ipure.dev/en • ${dateIso}</text>`);

  // Column headers
  const headerY = 122;
  lines.push(`  <line x1="36" y1="100" x2="${width - 36}" y2="100" stroke="#1e293b" stroke-width="1"/>`);
  lines.push(`  <text x="${labelX}" y="${headerY}" class="mono" font-size="11" font-weight="600" fill="#64748b" letter-spacing="0.8">PROVIDER</text>`);
  lines.push(`  <text x="${sampleX}" y="${headerY}" class="mono" font-size="11" font-weight="600" fill="#64748b" text-anchor="end" letter-spacing="0.8">SAMPLES</text>`);
  lines.push(`  <text x="${medX}" y="${headerY}" class="mono" font-size="11" font-weight="600" fill="#64748b" text-anchor="middle" letter-spacing="0.8">MEDIAN</text>`);
  lines.push(`  <text x="${aiBarX}" y="${headerY}" class="mono" font-size="11" font-weight="600" fill="#2dd4bf" letter-spacing="0.8">AI SERVICES USABLE % (CHATGPT / CLAUDE ≥50)</text>`);
  lines.push(`  <text x="${taintBarX}" y="${headerY}" class="mono" font-size="11" font-weight="600" fill="#fb7185" letter-spacing="0.8">BLACKLIST / ABUSE TAINT % (LOWER IS CLEANER)</text>`);
  lines.push(`  <line x1="36" y1="134" x2="${width - 36}" y2="134" stroke="#1e293b" stroke-width="1"/>`);

  // Vertical subtle gridlines for both bar charts
  for (const tick of [0.25, 0.5, 0.75, 1.0]) {
    const x1 = aiBarX + Math.round(aiBarW * tick);
    lines.push(`  <line x1="${x1}" y1="${topPad - 8}" x2="${x1}" y2="${topPad + rows.length * rowH}" stroke="#1e293b" stroke-dasharray="2 3" stroke-width="1"/>`);
  }
  for (const tick of [0.2, 0.4, 0.6, 0.8, 1.0]) {
    const x2 = taintBarX + Math.round(taintBarW * tick);
    lines.push(`  <line x1="${x2}" y1="${topPad - 8}" x2="${x2}" y2="${topPad + rows.length * rowH}" stroke="#1e293b" stroke-dasharray="2 3" stroke-width="1"/>`);
  }

  rows.forEach((p, idx) => {
    const y = topPad + idx * rowH;
    const cy = y + 20;

    if (idx % 2 === 0) {
      lines.push(`  <rect x="28" y="${y + 1}" width="${width - 56}" height="${rowH - 2}" rx="6" fill="#131c2e" fill-opacity="0.55"/>`);
    }

    const aiPct = p.scenarios.ai.usablePct ?? 0;
    const taintPct = p.blacklistAbusePct ?? 0;
    const aiW = Math.max(3, Math.round((aiPct / 100) * aiBarW));
    // Scale taint bar cleanly to 60% max so 2%..50% fills nicely without misleading truncation—label clearly!
    // Actually keep 0-100% linear scale so bars are 100% honest & directly comparable to AI Usable %!
    const taintW = Math.max(3, Math.round((taintPct / 100) * taintBarW));

    lines.push(`  <text x="${labelX}" y="${cy}" class="sans" font-size="13.5" font-weight="600" fill="#e2e8f0">${escXml(p.name)}</text>`);
    lines.push(`  <text x="${sampleX}" y="${cy}" class="mono" font-size="12" fill="#94a3b8" text-anchor="end">${fmtInt(p.sampleCount)}</text>`);

    // Median score pill
    const medBg = p.medianPurity >= 48 ? "#0f2e2b" : p.medianPurity >= 38 ? "#1e293b" : "#2a1b24";
    const medFg = p.medianPurity >= 48 ? "#5eead4" : p.medianPurity >= 38 ? "#cbd5e1" : "#fda4af";
    lines.push(`  <rect x="${medX - 24}" y="${y + 7}" width="48" height="20" rx="10" fill="${medBg}"/>`);
    lines.push(`  <text x="${medX}" y="${cy}" class="mono" font-size="11.5" font-weight="600" fill="${medFg}" text-anchor="middle">${p.medianPurity}</text>`);

    // AI Usable bar (0-100%)
    lines.push(`  <rect x="${aiBarX}" y="${y + 10}" width="${aiBarW}" height="13" rx="4" fill="#1e293b"/>`);
    lines.push(`  <rect x="${aiBarX}" y="${y + 10}" width="${aiW}" height="13" rx="4" fill="${aiColor(aiPct)}"/>`);
    lines.push(`  <text x="${aiBarX + aiBarW + 10}" y="${cy}" class="mono" font-size="12" font-weight="600" fill="#e2e8f0">${aiPct.toFixed(1)}%</text>`);

    // Blacklist / Abuse bar (0-100% linear scale)
    const tc = taintColor(taintPct);
    lines.push(`  <rect x="${taintBarX}" y="${y + 10}" width="${taintBarW}" height="13" rx="4" fill="#1e293b"/>`);
    lines.push(`  <rect x="${taintBarX}" y="${y + 10}" width="${taintW}" height="13" rx="4" fill="${tc}"/>`);
    lines.push(`  <text x="${taintBarX + taintBarW + 10}" y="${cy}" class="mono" font-size="12" font-weight="600" fill="${tc}">${taintPct.toFixed(1)}%</text>`);
  });

  // Footer
  const footerY = height - 24;
  lines.push(`  <line x1="36" y1="${height - 48}" x2="${width - 36}" y2="${height - 48}" stroke="#1e293b" stroke-width="1"/>`);
  lines.push(`  <text x="36" y="${footerY}" class="sans" font-size="11.5" fill="#64748b">Self-selected IPure samples (hosting IPs ≥ 50/provider). Both bars use 0–100% linear scales. Zero user or residential IPs exposed.</text>`);
  lines.push(`  <text x="${width - 36}" y="${footerY}" class="mono" font-size="11.5" fill="#94a3b8" text-anchor="end">github.com/milesqi88/ai-ip-purity-index</text>`);
  lines.push(`</svg>\n`);

  writeFileSync(join(ROOT, "assets/provider-purity-chart.svg"), lines.join("\n"), "utf8");
}

// 3. Render Network Types SVG Chart
function renderNetworkTypesChartSvg() {
  const order = [
    { key: "mobile", label: "Mobile Carrier" },
    { key: "residential", label: "Residential ISP" },
    { key: "business", label: "Business Broadband" },
    { key: "hosting", label: "Datacenter / Hosting" },
  ];
  const byType = new Map(index.networkTypes.map((n) => [n.type, n]));
  const rows = order.map((o) => ({ ...o, data: byType.get(o.key) })).filter((r) => r.data);

  const width = 1000;
  const height = 340;
  const topPad = 122;
  const rowH = 44;

  const lines = [];
  lines.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="IP Purity by Network Type">`);
  lines.push(`  <defs>`);
  lines.push(`    <linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1">`);
  lines.push(`      <stop offset="0%" stop-color="#090d14"/>`);
  lines.push(`      <stop offset="100%" stop-color="#0f172a"/>`);
  lines.push(`    </linearGradient>`);
  lines.push(`    <style>`);
  lines.push(`      .sans { font-family: 'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif; }`);
  lines.push(`      .mono { font-family: 'JetBrains Mono', 'Cascadia Code', ui-monospace, SFMono-Regular, Menlo, monospace; }`);
  lines.push(`    </style>`);
  lines.push(`  </defs>`);
  lines.push(`  <rect width="${width}" height="${height}" rx="16" fill="url(#bg2)"/>`);
  lines.push(`  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="15" fill="none" stroke="#1e293b" stroke-width="1.5"/>`);
  lines.push(`  <rect x="32" y="24" width="4" height="44" rx="2" fill="#2dd4bf"/>`);
  lines.push(`  <text x="48" y="42" class="sans" font-size="20" font-weight="700" fill="#f8fafc">Datacenter vs. Residential, Mobile &amp; Business IPs</text>`);
  lines.push(`  <text x="48" y="64" class="sans" font-size="13" fill="#94a3b8">Across ${fmtInt(index.summary.totalIpsAnalyzed)} tested IPs on IPure • Why datacenter IPs average 41.3 while consumer networks average 91–96</text>`);

  const headerY = 104;
  lines.push(`  <line x1="32" y1="84" x2="${width - 32}" y2="84" stroke="#1e293b" stroke-width="1"/>`);
  lines.push(`  <text x="32" y="${headerY}" class="mono" font-size="11" font-weight="600" fill="#64748b">NETWORK TYPE</text>`);
  lines.push(`  <text x="308" y="${headerY}" class="mono" font-size="11" font-weight="600" fill="#64748b" text-anchor="end">SAMPLES</text>`);
  lines.push(`  <text x="372" y="${headerY}" class="mono" font-size="11" font-weight="600" fill="#64748b" text-anchor="middle">MEDIAN</text>`);
  lines.push(`  <text x="430" y="${headerY}" class="mono" font-size="11" font-weight="600" fill="#2dd4bf">AVG PURITY (0–100)</text>`);
  lines.push(`  <text x="735" y="${headerY}" class="mono" font-size="11" font-weight="600" fill="#fb7185">BLACKLIST / ABUSE %</text>`);
  lines.push(`  <line x1="32" y1="114" x2="${width - 32}" y2="114" stroke="#1e293b" stroke-width="1"/>`);

  rows.forEach((r, idx) => {
    const d = r.data;
    const y = topPad + idx * rowH;
    const cy = y + 24;
    if (idx % 2 === 0) {
      lines.push(`  <rect x="24" y="${y + 2}" width="${width - 48}" height="${rowH - 4}" rx="8" fill="#131c2e" fill-opacity="0.55"/>`);
    }
    const barColor = r.key === "hosting" ? "#f59e0b" : "#2dd4bf";
    const avgW = Math.round((d.avgPurity / 100) * 220);
    const taintW = Math.round((d.blacklistAbusePct / 100) * 170);
    const taintColor = d.blacklistAbusePct <= 12 ? "#34d399" : d.blacklistAbusePct <= 18 ? "#fbbf24" : "#fb7185";

    lines.push(`  <text x="32" y="${cy}" class="sans" font-size="14" font-weight="600" fill="#e2e8f0">${escXml(r.label)}</text>`);
    lines.push(`  <text x="308" y="${cy}" class="mono" font-size="12.5" fill="#94a3b8" text-anchor="end">${fmtInt(d.sampleCount)} (${d.sharePct.toFixed(1)}%)</text>`);
    lines.push(`  <rect x="346" y="${y + 10}" width="52" height="22" rx="11" fill="${r.key === "hosting" ? "#2e2412" : "#0f2e2b"}"/>`);
    lines.push(`  <text x="372" y="${cy}" class="mono" font-size="12" font-weight="700" fill="${barColor}" text-anchor="middle">${d.medianPurity}</text>`);

    lines.push(`  <rect x="430" y="${y + 14}" width="220" height="14" rx="4" fill="#1e293b"/>`);
    lines.push(`  <rect x="430" y="${y + 14}" width="${avgW}" height="14" rx="4" fill="${barColor}"/>`);
    lines.push(`  <text x="660" y="${cy}" class="mono" font-size="12.5" font-weight="600" fill="#f8fafc">${d.avgPurity.toFixed(1)}</text>`);

    lines.push(`  <rect x="735" y="${y + 14}" width="170" height="14" rx="4" fill="#1e293b"/>`);
    lines.push(`  <rect x="735" y="${y + 14}" width="${taintW}" height="14" rx="4" fill="${taintColor}"/>`);
    lines.push(`  <text x="915" y="${cy}" class="mono" font-size="12.5" font-weight="600" fill="${taintColor}">${d.blacklistAbusePct.toFixed(1)}%</text>`);
  });

  lines.push(`  <text x="32" y="${height - 18}" class="sans" font-size="11.5" fill="#64748b">Source: IPure (ipure.dev/en) • Updated ${dateIso} • MIT License</text>`);
  lines.push(`</svg>\n`);

  writeFileSync(join(ROOT, "assets/network-types-chart.svg"), lines.join("\n"), "utf8");
}

// 4. Render README.md
function renderReadme() {
  const bySlug = new Map(index.providers.map((p) => [p.slug, p]));
  const byType = new Map(index.networkTypes.map((n) => [n.type, n]));

  const aws = bySlug.get("aws");
  const azure = bySlug.get("microsoft-azure");
  const vultr = bySlug.get("vultr");
  const hetzner = bySlug.get("hetzner");
  const bwh = bySlug.get("bandwagonhost");
  const m247 = bySlug.get("m247");
  const doProv = bySlug.get("digitalocean");
  const cf = bySlug.get("cloudflare");
  const hosting = byType.get("hosting");
  const residential = byType.get("residential");
  const mobile = byType.get("mobile");

  const providerTableRows = index.providers
    .map((p) => {
      const cat = p.category === "cloud" ? "Cloud" : p.category === "edge" ? "Edge/CDN" : "VPS";
      const nameCell = p.note ? `**${p.name}**<br/><sub>${p.note}</sub>` : `**${p.name}**`;
      return `| ${nameCell} | ${cat} | \`AS${p.mainAsn}\` | ${fmtInt(p.sampleCount)} | **${p.medianPurity}** | ${fmtNum(p.avgPurity)} | ${fmtPct(p.blacklistAbusePct)} | ${fmtPct(p.nativeIpPct)} | ${fmtPct(p.scenarios.ai.usablePct)} | ${fmtPct(p.scenarios.streaming.usablePct)} | ${fmtPct(p.scenarios.email.usablePct)} |`;
    })
    .join("\n");

  const networkTableRows = index.networkTypes
    .filter((n) => n.type !== "unknown")
    .map((n) => {
      const labelMap = {
        hosting: "Datacenter / Hosting",
        business: "Business Broadband",
        mobile: "Mobile Carrier",
        residential: "Residential ISP",
      };
      return `| **${labelMap[n.type] || n.type}** | ${fmtInt(n.sampleCount)} (${fmtPct(n.sharePct)}) | **${n.medianPurity}** | ${fmtNum(n.avgPurity)} | ${n.p25Purity}–${n.p75Purity} | ${fmtPct(n.blacklistAbusePct)} | ${fmtPct(n.scenarios.ai.usablePct)} | ${fmtPct(n.scenarios.streaming.usablePct)} |`;
    })
    .join("\n");

  const top15Asns = index.topHostingAsns.slice(0, 15);
  const restAsns = index.topHostingAsns.slice(15);
  const renderAsnRow = (a, idx) =>
    `| ${idx + 1} | \`AS${a.asn}\` | ${a.asnName.replace(/\|/g, "/")} | ${fmtInt(a.sampleCount)} | **${a.medianPurity}** | ${fmtNum(a.avgPurity)} | ${fmtPct(a.blacklistAbusePct)} | ${fmtPct(a.nativeIpPct)} | ${fmtPct(a.scenarios.ai.usablePct)} |`;

  const globalResolvers = index.publicResolvers.slice(0, 14);
  const resolverRows = globalResolvers
    .map(
      (r) =>
        `| [\`${r.ip}\`](${r.reportUrl}) | ${r.name} | \`AS${r.asn || "—"}\` | **${r.purity}/100** | ${r.level} |`,
    )
    .join("\n");

  const readme = `# AI IP Purity Index

**Open, weekly-updated IP reputation, blacklist taint, and AI-readiness benchmarks across ${fmtInt(index.summary.totalIpsAnalyzed)} real tested IPs and ${index.summary.providersTracked} Cloud & VPS providers.**

[![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)](LICENSE)
[![IPs Analyzed](https://img.shields.io/badge/IPs%20Analyzed-${encodeURIComponent(fmtInt(index.summary.totalIpsAnalyzed))}-0ea5e9)](data/index.json)
[![Providers](https://img.shields.io/badge/Cloud%20%26%20VPS%20Providers-${index.summary.providersTracked}-14b8a6)](#cloud-edge--vps-provider-benchmark)
[![Updated](https://img.shields.io/badge/Updated-${dateIso.replace(/-/g, "--")}-64748b)](data/index.json)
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

## Key Findings (Snapshot: ${dateIso})

1. **Datacenter penalty ≠ abuse taint (the AWS vs. Azure gap):**
   **AWS** (${fmtInt(aws.sampleCount)} hosting IPs, median **${aws.medianPurity}/100**) and **Microsoft Azure** (${fmtInt(azure.sampleCount)} hosting IPs, median **${azure.medianPurity}/100**) sit at almost the exact same baseline because both are flagged as cloud ranges—yet **AWS has only ${fmtPct(aws.blacklistAbusePct)} behavioral blacklist/abuse taint vs. ${fmtPct(azure.blacklistAbusePct)} on Azure** (nearly 8× higher).
2. **Nearly half of tested IPs on high-VPN-density networks carry active abuse records:**
   **M247** (${fmtPct(m247.blacklistAbusePct)} tainted), **Microsoft Azure** (${fmtPct(azure.blacklistAbusePct)}), **DigitalOcean** (${fmtPct(doProv.blacklistAbusePct)}), and **Cloudflare** (${fmtPct(cf.blacklistAbusePct)}) show substantially higher behavioral taint than **BandwagonHost** (${fmtPct(bwh.blacklistAbusePct)}), **Vultr** (${fmtPct(vultr.blacklistAbusePct)}), or **AWS** (${fmtPct(aws.blacklistAbusePct)}).
3. **Clean abuse record doesn't guarantee native geolocation:**
   **BandwagonHost** has the lowest blacklist/abuse rate in the entire index (**${fmtPct(bwh.blacklistAbusePct)}**), yet only **${fmtPct(bwh.nativeIpPct)} native IP** alignment (meaning 95%+ are cross-border announced ranges). In contrast, **Hetzner** delivers **${fmtPct(hetzner.nativeIpPct)} native IP** with a **${hetzner.medianPurity}** median score.
4. **0% of major hyperscaler IPs reach "zero-friction" (\`>=70\`) on AI frontends:**
   Across **${fmtInt(hosting.sampleCount)} datacenter IPs** (median purity **${hosting.medianPurity}**, avg **${fmtNum(hosting.avgPurity)}**), clean nodes top out at **Fair / Usable (\`>=50\`)**—meaning usable for ChatGPT/Claude with occasional verification. Consumer networks (**Residential** avg **${fmtNum(residential.avgPurity)}**, **Mobile** avg **${fmtNum(mobile.avgPurity)}**) maintain a **100** median purity and **98–99%** AI readiness.

---

## Visual Overview

<p align="center">
  <img src="assets/provider-purity-chart.svg" alt="AI IP Purity Index — Cloud & VPS Benchmark" width="100%"/>
</p>

---

## Cloud, Edge & VPS Provider Benchmark

*Sorted by sample size (hosting IPs only, minimum \`n >= 50\`). Machine-readable exports: [\`data/index.json\`](data/index.json) · [\`data/providers.csv\`](data/providers.csv).*

| Provider | Type | Primary ASN | Samples | Median Purity | Avg Purity | Blacklist / Abuse | Native IP | AI Usable (ChatGPT/Claude) | Streaming Usable (TikTok/Netflix) | SMTP Email Usable |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
${providerTableRows}

> **Reading the columns:**
> - **Median / Avg Purity (\`0–100\`)**: Higher is cleaner. Datacenter IPs typically sit in the \`30–55\` range due to cloud/hosting profile penalties.
> - **Blacklist / Abuse**: Share of IPs with at least one *behavioral* red flag (public DNSBL hit, confirmed abuse report, Tor exit, or honeypot activity). This is the hardest signal to recover from.
> - **Native IP**: Share where the RIR registration country matches the observed deployment country (crucial for geo-strict services like TikTok/Netflix/Steam).
> - **AI Usable (\`>=50\`)**: Share of non-restricted-region IPs scoring Fair or better for ChatGPT / Claude / Gemini (no hard behavioral block; may still see occasional verification on datacenter ranges). See [\`METHODOLOGY.md\`](METHODOLOGY.md) for full weights.

---

## Datacenter vs. Consumer Networks

<p align="center">
  <img src="assets/network-types-chart.svg" alt="Datacenter vs Consumer Network IP Purity" width="100%"/>
</p>

| Network Type | Samples (% of Corpus) | Median Purity | Avg Purity | IQR (P25–P75) | Blacklist / Abuse | AI Usable (Eligible) | Streaming Usable |
|---|---:|---:|---:|---:|---:|---:|---:|
${networkTableRows}

---

## Top Hosting ASNs (Minimum 100 Samples)

Full 30-ASN table available in [\`data/top-asns.csv\`](data/top-asns.csv) and [\`data/index.json\`](data/index.json).

| # | ASN | Official ASN Name | Samples | Median | Avg | Blacklist / Abuse | Native IP | AI Usable |
|---:|---|---|---:|---:|---:|---:|---:|---:|
${top15Asns.map(renderAsnRow).join("\n")}

<details>
<summary><strong>Show Ranks 16–30 Hosting ASNs</strong></summary>

| # | ASN | Official ASN Name | Samples | Median | Avg | Blacklist / Abuse | Native IP | AI Usable |
|---:|---|---|---:|---:|---:|---:|---:|---:|
${restAsns.map((a, i) => renderAsnRow(a, i + 15)).join("\n")}

</details>

---

## Curated Public DNS Infrastructure Baselines

These are **explicitly authorized, well-known public DNS resolvers** published strictly as network-reputation baselines (scenario scores are N/A because no user browses through \`8.8.8.8\` or \`1.1.1.1\`). Full 28-resolver list is in [\`data/index.json\`](data/index.json).

| Public Resolver IP | Service | ASN | Purity Score | Level |
|---|---|---|---:|---|
${resolverRows}

---

## Use This Data in Your Agent or Pipeline

### 1. Filter Providers Locally (Zero Dependencies)

\`\`\`bash
python3 examples/query_index.py --max-taint 15 --min-native 50
\`\`\`

### 2. Check Any Specific IP via IPure JSON API

You buy **one IP**, not a provider's average—always check the exact IP you get before putting it into production:

\`\`\`bash
curl -s "https://ipure.dev/api/v1/ip/8.8.8.8?lang=en" | jq '{ip: .data.ip, purity: .data.risk.purity, ai: (.data.scenarios[] | select(.id=="ai") | {score, level})}'
\`\`\`

- **Interactive Web Checker (Free):** [https://ipure.dev/en](https://ipure.dev/en)
- **Batch Clean 200–500 Proxy / VPS IPs & Export CSV:** [https://ipure.dev/en/batch](https://ipure.dev/en/batch)
- **Daily Blacklist Watchlist Alerts (Webhook / Email):** [https://ipure.dev/en/dashboard](https://ipure.dev/en/dashboard)

### 3. Give Claude / Cursor / AI Agents Live IP Checks via Hosted MCP

Add IPure's Hosted MCP server ([docs & instant free API key](https://ipure.dev/en/mcp)):

\`\`\`json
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
\`\`\`

Using Claude Code, Codex, or OpenClaw? Install the official agent skill bundle at **[milesqi88/ipure-skills](https://github.com/milesqi88/ipure-skills)**.

---

## Methodology, Bias Disclosure & Privacy

- **Selection Bias:** Data comes from real IPs checked by IPure users and agents (skewing toward VPS, proxy, and developer egress ranges), not a random internet scan. Treat these figures as empirical priors, not universal rankings.
- **Privacy First:** **Zero** user query logs, residential IPs, mobile IPs, or customer SWIP records are ever exported. Providers require \`n >= 50\` and standalone ASNs require \`n >= 100\`. Every weekly export passes an automated IPv4 literal guard verifying that only the 28 curated public DNS resolvers appear as individual IPs.
- **Full Details & BibTeX Citation:** Read [\`METHODOLOGY.md\`](METHODOLOGY.md).

---

## License

MIT © [Miles Qi](https://github.com/milesqi88) · Built with data from [IPure](https://ipure.dev/en).
`;

  writeFileSync(join(ROOT, "README.md"), readme, "utf8");
}

mkdirSync(join(ROOT, "data"), { recursive: true });
mkdirSync(join(ROOT, "assets"), { recursive: true });
writeCsvs();
renderProviderChartSvg();
renderNetworkTypesChartSvg();
renderReadme();
console.log("[render-readme] Generated CSVs, SVGs, and README.md successfully.");
