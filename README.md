# Neobi MCP

**Open cannabis market intelligence for AI agents.**

Connect any MCP-compatible agent directly to Neobi's normalized Canadian cannabis retail
data — products, stores, brands, observed pricing, assortment, and distribution.

```
https://neobi-apim-cc.azure-api.net/mcp-open-prod
```

**Remote server. Nothing to install.** Point your client at the endpoint above and ask.
The open tier is read-only, needs no account, no API key, and no credentials.

Open data. Open protocol.

---

## Connect

**Claude Code**

```bash
claude mcp add --transport http neobi https://neobi-apim-cc.azure-api.net/mcp-open-prod
```

**Claude (web / Desktop)** — Settings → Connectors → **Add custom connector** →
paste the URL. Nothing else to fill in. ([details](examples/claude.md))

**Cursor** — one-click:

[![Add to Cursor](https://img.shields.io/badge/Cursor-Add_Neobi_MCP-000000)](cursor://anysphere.cursor-deeplink/mcp/install?name=neobi&config=eyJ1cmwiOiJodHRwczovL25lb2JpLWFwaW0tY2MuYXp1cmUtYXBpLm5ldC9tY3Atb3Blbi1wcm9kIn0=)
([manual setup](examples/cursor.md))

**VS Code (Copilot)**

```bash
code --add-mcp "{\"name\":\"neobi\",\"type\":\"http\",\"url\":\"https://neobi-apim-cc.azure-api.net/mcp-open-prod\"}"
```

**ChatGPT** — developer-mode connector, see [examples/chatgpt.md](examples/chatgpt.md).

**Anything else** — any client that supports remote MCP over streamable HTTP works.
Copy the URL; no headers required.

Verify a connection without any client:

```bash
node scripts/check.mjs
```

## Try asking

```
What are the 10 most widely distributed pre-roll brands in Alberta?
Which Alberta stores carry Spinach?
Find Pink Kush products in Alberta.
What does this product sell for across Alberta menus?
How many cannabis stores are there in British Columbia?
What share of Alberta's shelf does Pure Sunfarms occupy?
```

More in [prompts/examples.md](prompts/examples.md).

## Tools

Nine read-only market tools. Full parameter reference: [docs/tools.md](docs/tools.md).

| Tool | What it answers |
|---|---|
| `search_products` | Resolves loose wording to catalogued product names. Call before pricing/distribution lookups. |
| `get_product_distribution` | How many stores carry a product. |
| `get_product_pricing` | Average shelf price and the cheapest stores listing a product. |
| `find_stores_carrying_brand` | Which stores stock a brand — any brand, including competitors. |
| `get_store_assortment` | One store's category mix and price positioning. |
| `get_brand_distribution_share` | A brand's shelf presence, product by product. |
| `get_market_size` | Headline counts — stores, products, producers, brands, categories. |
| `rank_by_distribution` | Biggest brands / products / categories by shelf presence. |
| `analyze_brand_pod_share` | What share of a province's available points of distribution a brand occupies. |

Every response carries a `lineage` block — source, filters as applied, and the `asOf`
timestamp of the underlying data — plus explicit `caveats` where they matter.

## Data coverage

Daily-refreshed observations of Canadian retail cannabis menus: all ten provinces and
three territories, thousands of store menus, tens of thousands of catalogued products.

Two things this data **is not**:

- **Not sales data.** Distribution measures shelf presence — how many store menus list a
  product — not units or revenue sold. Never present shelf share as market share.
- **Not point-of-sale.** Prices are observed retail menu prices, not wholesale or
  transaction prices.

Full methodology: [docs/data-methodology.md](docs/data-methodology.md).

## Access

| | |
|---|---|
| Current tier | **Open preview** — public, read-only, no credentials |
| Rate limit | 60 requests/min per client |
| Result caps | 500 stores per list, 100 ranking rows |
| Caching | Responses cached ~10 minutes |
| SLA | None — this is a preview; names and shapes may change |

Authenticated tiers add portfolio-aware intelligence for Neobi customers.
Details: [docs/access.md](docs/access.md).

## Behind the endpoint

MCP is an agent-facing projection of Neobi's versioned REST market API — same data,
same operations, same rate limits. The tool definitions your client discovers from
`tools/list` are generated from that API's own contract, so the server and this
documentation cannot drift apart on their own.

- Tool reference: [neobi.io/api-docs](https://neobi.io/api-docs)
- MCP overview: [neobi.io/mcp](https://neobi.io/mcp)
- Open data: [neobi.io/open-data](https://neobi.io/open-data)

MCP is the public API. Direct REST access to the market API is arranged through
Neobi onboarding — [info@neobi.io](mailto:info@neobi.io).

---

**Neobi** — market intelligence infrastructure for humans, applications, and AI agents.
[neobi.io](https://neobi.io) · [info@neobi.io](mailto:info@neobi.io)
