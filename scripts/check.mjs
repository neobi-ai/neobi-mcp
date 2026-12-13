#!/usr/bin/env node
/**
 * Neobi AI Connector connection check.
 *
 * Verifies the public endpoint end to end with no dependencies: initialize, tool discovery, one
 * tool call that needs no key, and one that does.
 *
 *   node scripts/check.mjs
 *
 * To check a key, put it in the NEOBI_KEY environment variable. It is sent as a request header
 * and never printed.
 */
const ENDPOINT = process.env.NEOBI_MCP_URL ?? "https://neobi-apim-cc.azure-api.net/open";
const KEY = process.env.NEOBI_KEY;

const LEVELS = {
  "No key": ["search_products", "search_brands", "get_market_size"],
  "Neobi key": [
    "get_product_distribution", "get_product_pricing", "find_stores_carrying_brand",
    "get_store_assortment", "compare_store_assortments", "list_store_products",
    "find_product_at_store", "get_brand_distribution_share", "rank_by_distribution",
    "get_my_context", "get_my_portfolio", "find_distribution_gaps",
    "get_store_portfolio_detail", "find_competitor_whitespace",
  ],
  "Neobi Pro": ["analyze_brand_pod_share", "get_data_freshness"],
};

async function rpc(method, params, id) {
  const headers = { "Content-Type": "application/json", Accept: "application/json, text/event-stream" };
  if (KEY) headers["Ocp-Apim-Subscription-Key"] = KEY;
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers,
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });
  if (res.status === 429) throw new Error("HTTP 429: rate limit reached. Wait a minute and try again.");
  if (res.status === 403) {
    const wait = res.headers.get("retry-after");
    throw new Error(`HTTP 403: daily limit reached.${wait ? ` Try again in ${wait} seconds.` : ""}`);
  }
  if (!res.ok) throw new Error(`HTTP ${res.status} on ${method}`);
  const body = await res.json();
  if (body.error) throw new Error(`${method}: JSON-RPC ${body.error.code}: ${body.error.message}`);
  return body.result;
}

async function main() {
  console.log(`Checking ${ENDPOINT} ${KEY ? "with the key in NEOBI_KEY" : "without a key"}\n`);
  let ok = true;

  const init = await rpc("initialize", {
    protocolVersion: "2024-11-05",
    capabilities: {},
    clientInfo: { name: "neobi-check", version: "1.1.0" },
  }, 1);
  console.log(`✓ initialize     ${init.serverInfo.name} ${init.serverInfo.version} (protocol ${init.protocolVersion})`);

  const { tools } = await rpc("tools/list", {}, 2);
  console.log(`✓ tools/list     ${tools.length} tools`);

  const expected = Object.values(LEVELS).flat();
  const names = new Set(tools.map((t) => t.name));
  const missing = expected.filter((n) => !names.has(n));
  const extra = [...names].filter((n) => !expected.includes(n));
  if (missing.length) { ok = false; console.warn(`⚠ missing expected tools: ${missing.join(", ")}`); }
  if (extra.length) { ok = false; console.warn(`⚠ tools not yet documented here: ${extra.join(", ")} (update docs/tools.md)`); }
  if (ok) console.log("✓ documentation  matches the live tool list");

  const size = await rpc("tools/call", {
    name: "get_market_size",
    arguments: { metric: "stores", province: "Alberta" },
  }, 3);
  if (size.isError) throw new Error(`get_market_size: ${size.content[0].text}`);
  const market = JSON.parse(size.content[0].text);
  console.log(`✓ no-key tool    ${market.count} Alberta stores (as of ${market.lineage?.asOf ?? "?"})`);

  const keyed = await rpc("tools/call", {
    name: "rank_by_distribution",
    arguments: { dimension: "category", province: "Alberta", limit: 1 },
  }, 4);
  if (!keyed.isError) {
    console.log("✓ key tools      unlocked");
  } else if (!KEY && keyed.content[0].text.includes("needs a Neobi key")) {
    console.log("• key tools      locked, as expected without a key: https://neobi.io/early-access");
  } else if (KEY && keyed.content[0].text.includes("needs a Neobi key")) {
    ok = false;
    console.warn("⚠ key tools      locked: the key in NEOBI_KEY was not accepted. Check it for typos.");
  } else {
    ok = false;
    console.warn(`⚠ key tools      ${keyed.content[0].text}`);
  }

  console.log(ok ? "\nAll good. You're connected." : "\nConnected, but see the warnings above.");
  if (!ok) process.exitCode = 1;
}

main().catch((err) => {
  console.error(`✗ ${err.message}`);
  process.exitCode = 1;
});
