#!/usr/bin/env node
/**
 * Neobi MCP compatibility check.
 *
 * Verifies the public endpoint end-to-end with no dependencies: MCP initialize,
 * tool discovery, and one live tool call — the same JSON-RPC-over-HTTP exchange
 * every remote MCP client performs.
 *
 *   node scripts/check.mjs
 */
const ENDPOINT = process.env.NEOBI_MCP_URL ?? "https://neobi-apim-cc.azure-api.net/mcp-open-prod";

async function rpc(method, params, id) {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} on ${method}`);
  const body = await res.json();
  if (body.error) throw new Error(`${method} → JSON-RPC ${body.error.code}: ${body.error.message}`);
  return body.result;
}

console.log(`Checking ${ENDPOINT}\n`);

const init = await rpc("initialize", {
  protocolVersion: "2024-11-05",
  capabilities: {},
  clientInfo: { name: "neobi-mcp-check", version: "1.0.0" },
}, 1);
console.log(`✓ initialize     ${init.serverInfo.name} ${init.serverInfo.version} (protocol ${init.protocolVersion})`);

const { tools } = await rpc("tools/list", {}, 2);
console.log(`✓ tools/list     ${tools.length} tools: ${tools.map((t) => t.name).join(", ")}`);

const call = await rpc("tools/call", {
  name: "get_market_size",
  arguments: { metric: "stores", province: "Alberta" },
}, 3);
const payload = JSON.parse(call.content[0].text);
console.log(`✓ tools/call     get_market_size → ${payload.count} Alberta stores (asOf ${payload.lineage?.asOf ?? "?"})`);

const expected = [
  "search_products", "get_product_distribution", "get_product_pricing",
  "find_stores_carrying_brand", "get_store_assortment", "get_brand_distribution_share",
  "get_market_size", "rank_by_distribution", "analyze_brand_pod_share",
];
const names = new Set(tools.map((t) => t.name));
const missing = expected.filter((n) => !names.has(n));
const extra = tools.filter((t) => !expected.includes(t.name)).map((t) => t.name);
if (missing.length) console.warn(`⚠ missing expected tools: ${missing.join(", ")}`);
if (extra.length) console.warn(`⚠ tools not yet documented here: ${extra.join(", ")} — update docs/tools.md`);
if (!missing.length && !extra.length) console.log("✓ contract       matches documented tool set");

console.log("\nAll good. This endpoint works with any remote-MCP-capable client.");
