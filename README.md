# Neobi AI Connector

**Canadian cannabis retail data for AI assistants and agents.**

Connect any assistant that supports remote MCP servers to Neobi's normalized view of Canadian
retail menus: products, stores, brands, observed prices, assortment and distribution.

```
https://neobi-apim-cc.azure-api.net/open
```

**Remote server. Nothing to install.** Every tool is read-only, and the same address serves every
access level.

## Access levels

You can connect without an account. A key decides how much the connector will answer.

| Level | What it unlocks | How to get it |
|---|---|---|
| **No key** | 3 tools: product search, brand search and market size | Connect, nothing else |
| **Neobi key** | 14 more: where brands are stocked, observed prices, store menus, rankings and your own portfolio | [Get early access](https://neobi.io/early-access) |
| **Neobi Pro** | 2 more: share of points of distribution and data freshness. Unlocked by a key linked to an account on a Pro plan or trial | [Ask Neobi](mailto:info@neobi.io) |

Your client always lists all 19 tools. A locked tool answers with the level that unlocks it, so
that message means "needs access", not "broken".

**Keep your key safe.** Send it only as a request header named `Ocp-Apim-Subscription-Key`. Never
put it in the URL, a chat or a shared file: connector settings and screenshots show the URL in
plain text.

## Connect

These steps connect without a key. Each guide also shows how to add one.

**Claude (web and Desktop)**: Customize → Connectors → **+ Add** → **Add custom connector** →
paste the URL → set the sign-in method to **No sign-in** → **Add**.
([details and keys](examples/claude.md))

**Claude Code**

```bash
claude mcp add --transport http neobi https://neobi-apim-cc.azure-api.net/open
```

**Cursor**, one click:

[![Add to Cursor](https://img.shields.io/badge/Cursor-Add_Neobi-000000)](https://cursor.com/install-mcp?name=neobi&config=eyJ1cmwiOiJodHRwczovL25lb2JpLWFwaW0tY2MuYXp1cmUtYXBpLm5ldC9vcGVuIn0=)
([manual setup and keys](examples/cursor.md))

**VS Code (Copilot)**: add a short entry to one settings file. See
[examples/vscode.md](examples/vscode.md).

**ChatGPT**: runs the three no-key tools. See [examples/chatgpt.md](examples/chatgpt.md).

**Anything else**: any client that supports remote MCP over streamable HTTP works. Paste the URL,
and add the header if you have a key.

Check the connection without any client (needs Node.js 18 or later):

```bash
node scripts/check.mjs
```

## Try asking

**No key**

```
How many cannabis stores are there in Alberta, and what date is that count from?
Find Pink Kush products in Alberta.
What is the exact catalogue spelling of the brand Spinach, and how many stores list it?
```

**Neobi key**

```
What are the 10 most widely distributed pre-roll brands in Alberta?
Which Calgary stores carry Spinach?
What does Pure Sunfarms Pink Kush 7g list for across Alberta menus?
```

**Neobi Pro**

```
What share of Alberta's available points of distribution does Pure Sunfarms have?
```

More in [prompts/examples.md](prompts/examples.md).

## Tools

Nineteen read-only tools. Full parameter reference: [docs/tools.md](docs/tools.md).

| Tool | What it answers | Level |
|---|---|---|
| `search_products` | Matches loose wording to catalogued product names. Call it before product lookups. | No key |
| `search_brands` | Matches a brand name to the spelling the catalogue uses. Call it before brand lookups. | No key |
| `get_market_size` | How many stores, products, brands or categories are observed. | No key |
| `get_product_distribution` | How many stores list a product. | Neobi key |
| `get_product_pricing` | Average observed shelf price, and the stores listing a product cheapest. | Neobi key |
| `find_stores_carrying_brand` | Which stores list a brand. Works for any brand. | Neobi key |
| `get_store_assortment` | One store's category mix and, on request, price position. | Neobi key |
| `compare_store_assortments` | Up to 15 stores side by side, or the medical channel. | Neobi key |
| `list_store_products` | The products in one category across named stores. | Neobi key |
| `find_product_at_store` | Whether a store currently lists a product, and at what price. | Neobi key |
| `get_brand_distribution_share` | A brand's products by store reach. | Neobi key |
| `rank_by_distribution` | Brands, products or categories ranked by shelf presence. | Neobi key |
| `get_my_context` | Your role, territory, stores, brands and plan. | Neobi key* |
| `get_my_portfolio` | Your brands and the products tracked for them. | Neobi key* |
| `find_distribution_gaps` | Stores missing the most of your portfolio. | Neobi key* |
| `get_store_portfolio_detail` | Your coverage at one store. | Neobi key* |
| `find_competitor_whitespace` | Stores listing a competitor but not your brand. | Neobi key* |
| `analyze_brand_pod_share` | A brand's share of a province's points of distribution. | Neobi Pro |
| `get_data_freshness` | When each data source was last updated. | Neobi Pro |

\* Portfolio tools also need a key linked to your Neobi account and an active or trial plan. All but
`get_my_context` need your brands set up too. See [docs/access.md](docs/access.md).

Successful data responses carry a `lineage` block (source, filters as applied, and the `asOf` time
of the underlying data) and an `attribution` block. When you publish a figure, credit
"Source: Neobi" with a link to [neobi.io/plans](https://neobi.io/plans#ai-assistants) and the
as-of date.

## What the data is, and is not

Daily observations of Canadian retail cannabis menus across all ten provinces and three
territories.

- **Not sales data.** Distribution measures shelf presence: how many store menus list a product,
  not how much it sells. Never present it as market share.
- **Not point-of-sale.** Prices are observed retail menu prices, not wholesale or transaction
  prices.

Full methodology: [docs/data-methodology.md](docs/data-methodology.md).

## Limits

| | No key | With a key |
|---|---|---|
| Requests | 20 a minute and 200 a day, per IP address | 60 a minute and 2,000 a day, per key |
| Longest lists | 100 products per search | 500 rows for stores carrying a brand, a brand's products and competitor whitespace. Other tools stop sooner |

Where a list is cut off, the response gives the true total. Responses can be cached for about 10
minutes. This is a preview with no SLA. Tool names and response shapes may change. Details:
[docs/access.md](docs/access.md).

## Links

- Plans and access levels: [neobi.io/plans](https://neobi.io/plans#ai-assistants)
- AI Connector overview and live console: [neobi.io/developers](https://neobi.io/developers)
- Tool reference on the web: [neobi.io/api-docs](https://neobi.io/api-docs)
- Open data: [neobi.io/open-data](https://neobi.io/open-data)
- Questions: [info@neobi.io](mailto:info@neobi.io)

---

**Neobi**: market intelligence for people, applications and AI agents.
[neobi.io](https://neobi.io)
