# Tool reference

Nineteen read-only tools, served from `https://neobi-apim-cc.azure-api.net/open`.

| Level | Tools |
|---|---|
| **No key** | [search_products](#search_products), [search_brands](#search_brands), [get_market_size](#get_market_size) |
| **Neobi key**, market | [get_product_distribution](#get_product_distribution), [get_product_pricing](#get_product_pricing), [find_stores_carrying_brand](#find_stores_carrying_brand), [get_store_assortment](#get_store_assortment), [compare_store_assortments](#compare_store_assortments), [list_store_products](#list_store_products), [find_product_at_store](#find_product_at_store), [get_brand_distribution_share](#get_brand_distribution_share), [rank_by_distribution](#rank_by_distribution) |
| **Neobi key**, portfolio | [get_my_context](#get_my_context), [get_my_portfolio](#get_my_portfolio), [find_distribution_gaps](#find_distribution_gaps), [get_store_portfolio_detail](#get_store_portfolio_detail), [find_competitor_whitespace](#find_competitor_whitespace) |
| **Neobi Pro** | [analyze_brand_pod_share](#analyze_brand_pod_share), [get_data_freshness](#get_data_freshness) |

How to get each level: [access.md](access.md).

**`tools/list` always returns all 19 tools.** Tools above your level are marked
`[Needs a Neobi key]` or `[Neobi Pro]`. Without a key, locked tools are listed without their
parameters.

**Conventions that apply to every tool:**

- `province` accepts a full name (`Alberta`) or two-letter code (`AB`). **Most tools read a misspelled
  province as "no province" and answer for all of Canada.** Check `lineage.filters.province` before
  you quote a number.
- Validation failures return a tool result with `isError: true` and a structured body:
  `{"error": "<code>", "message": "<human-readable>"}`.
- Calling a tool above your level returns `isError: true` with a plain sentence, not a JSON body,
  that names the level you need.
- Calling an undefined tool fails at the protocol level with JSON-RPC error `-32602`.
- Successful data responses carry a `lineage` block: `source`, `filters` (as actually applied),
  `asOf` (the timestamp of the underlying data: quote this, not "today"), `sourceClass` and
  `basis`. An `attribution` block gives the credit line. Some responses add `caveats`.
- Where a list can be cut off, `total` is the true count and `truncated` says whether rows were
  left out. Quote `total`, never the number of rows you received.
- Store counts are distinct retail locations, not banners, chains or accounts.
- An unknown `city` is refused with `unknown_city`, and a name found in more than one province
  with `ambiguous_city`. Neither is ever answered as zero.
- Rate limits: 20 requests a minute and 200 a day per IP address without a key; 60 a minute and
  2,000 a day with one.

---

# No key

## search_products

**Level:** No key

Match loose product wording to catalogued product names.

Call this **first** whenever someone names a product informally. Pricing and distribution match on
the exact catalogued name, so a loosely worded name is the most common cause of a wrong "no stores
carry this" answer. Pass the returned `productName` or `gtin` onward.

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `query` | string | conditional | Product wording, such as `"pink kush 3.5g"`. Required unless `brand` is given |
| `brand` | string | conditional | Exact catalogued brand: returns only its products |
| `province` | string | no | Scopes **both** the results and `storeCount` |
| `limit` | integer | no | Default 10, maximum 100 |

Each row is one GTIN. A product sold under several GTINs returns several rows whose store counts
overlap, so never add them together. `storeCount` follows `province`, and
`lineage.filters.storeCountScope` states the scope used.

**Errors:** `query_required`

```json
{"name": "search_products", "arguments": {"query": "pink kush 3.5g", "province": "AB", "limit": 2}}
```

```json
{
  "items": [
    {"productName": "Pink Kush Pre-Roll (10 x 0.35g)", "brand": "Pure Sunfarms", "gtin": "628188006715", "storeCount": 385},
    {"productName": "Pink Kush Dried Flower (7g)", "brand": "Pure Sunfarms", "gtin": "628188000133", "storeCount": 381}
  ],
  "total": 48,
  "truncated": true,
  "lineage": {
    "source": "Neobi retail menu catalogue",
    "filters": {"province": "Alberta", "query": "pink kush 3.5g", "storeCountScope": "Alberta"},
    "asOf": "2026-12-12T16:53:49.5554642Z",
    "sourceClass": "observed_menu",
    "...": "..."
  },
  "...": "..."
}
```

---

## search_brands

**Level:** No key

Match a brand name to the spelling the catalogue uses. Call it before any tool that takes a
`brand`: those tools match the catalogue spelling exactly.

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `query` | string | yes | Brand wording, such as `"pearls by gron"` |
| `province` | string | no | Scopes `storeCount` |
| `limit` | integer | no | Default 10, maximum 50 |

`status: no_brand_match` means the brand is not catalogued under that spelling. It does **not** mean
the brand has no distribution. A match with a single product is usually a coincidence in another
brand's product name.

**Errors:** `query_required`

```json
{"name": "search_brands", "arguments": {"query": "spinach", "province": "AB", "limit": 2}}
```

```json
{"status": "ok", "query": "spinach", "matches": [{"brand": "Spinach", "productCount": 211, "storeCount": 546, "matchType": "exact", "...": "..."}], "...": "..."}
```

---

## get_market_size

**Level:** No key

Get a headline market count from a pre-computed daily summary.

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `metric` | string | yes | One of `stores`, `products`, `producers`, `brands`, `categories` |
| `province` | string | no | Full name or two-letter code. Omit for national |

Use it for the denominator before quoting any coverage percentage. `producers` counts the retail
operators behind the stores, not licensed cannabis producers.

**Errors:** `metric_required`, `metric_unsupported`

```json
{"name": "get_market_size", "arguments": {"metric": "stores", "province": "Alberta"}}
```

```json
{"metric": "stores", "count": 589, "lineage": {"source": "Neobi market summary", "filters": {"province": "Alberta"}, "asOf": "2026-12-12T16:54:05.1670280Z", "...": "..."}, "...": "..."}
```

---

# Neobi key: market tools

## get_product_distribution

**Level:** Neobi key

Count the stores listing a product.

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `product` | string | conditional | Exact catalogued name. Required unless `gtin` is given |
| `gtin` | string | conditional | Takes precedence over `product` |
| `province` | string | no | Full name or two-letter code. Omit for national |
| `city` | string | no | Such as `Calgary`. Add `province` if the name exists in more than one |
| `includeOutOfStockStores` | boolean | no | Default false. True also names the out-of-stock stores |

Use `gtin` when you have it. A loosely worded name will under-count.

**Errors:** `product_or_gtin_required`, `unknown_city`, `ambiguous_city`

---

## get_product_pricing

**Level:** Neobi key

Get a product's average observed shelf price and the stores listing it cheapest.

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `product` | string | conditional | Required unless `gtin` is given. **Needed for the cheapest-store list** |
| `gtin` | string | conditional | Takes precedence over `product` |
| `province` | string | no | Full name or two-letter code. Omit for national |
| `city` | string | no | Such as `Calgary`. Add `province` if the name exists in more than one |
| `limit` | integer | no | Cheapest stores to list. Default 10, maximum 50 |

`province` and `city` apply to the average **and** the list. Pass `city` for local questions: a
province-wide list can be filled by discount chains. Placeholder and conflicting prices are removed
first, and `excludedListings` says how many conflicts were. Prices are menu prices, not wholesale,
landed or promotional cost.

**Errors:** `product_or_gtin_required`, `unknown_city`, `ambiguous_city`

---

## find_stores_carrying_brand

**Level:** Neobi key

List the stores carrying a brand, with store name, city and province.

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `brand` | string | yes | Exact catalogue spelling, from `search_brands` |
| `province` | string | no | Full name or two-letter code. Omit for national |
| `city` | string | no | Such as `Calgary`. Add `province` if the name exists in more than one |

Works for **any** brand, not only your own. Returns up to **500 stores**; Neobi Pro returns them
all. Rows include the store identifier that other tools take as `producerId`.

**Errors:** `brand_required`, `unknown_city`, `ambiguous_city`. An unmatched brand returns
`status: no_brand_match`, not zero.

---

## get_store_assortment

**Level:** Neobi key

Describe what one store stocks: distinct products by category and subcategory.

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `producerId` | string | yes | Store identifier from `find_stores_carrying_brand` or `find_product_at_store` |
| `includePricing` | boolean | no | Default false. True adds average prices by category against a province average |
| `province` | string | no | Used only with `includePricing`. Defaults to the store's own province |
| `publishedStatus` | string | no | `any` (default) or `in_stock`, which includes Call to Confirm |

`producerId` is a **store** identifier, not a licensed producer. `menu_not_observed` means Neobi has
no current menu for the store. It does not mean an empty shelf. Price comparisons are not adjusted
for pack size.

**Errors:** `producerId_required`, `published_status_unsupported`

---

## compare_store_assortments

**Level:** Neobi key

Compare several stores' category mix side by side, or a whole channel's.

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `stores` | string | conditional | Comma-separated `producerId`s, at most 15. Required unless `channel` is given |
| `channel` | string | conditional | `medical`, instead of `stores` |
| `publishedStatus` | string | no | `any` (default) or `in_stock`, which includes Call to Confirm |

Give `stores` or `channel`, not both. No prices are returned.

**Errors:** `stores_or_channel_required`, `stores_or_channel_not_both`, `too_many_stores`,
`channel_unsupported`, `published_status_unsupported`

---

## list_store_products

**Level:** Neobi key

List the products in one category across named stores.

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `category` | string | yes | Such as `Vapes`, `Extracts`, `Flower`, `Edibles`, `Pre-Rolls` |
| `stores` | string | conditional | Comma-separated `producerId`s, at most 15. Required unless `channel` is given |
| `channel` | string | conditional | `medical`, instead of `stores` |
| `subcategory` | string | no | Such as `510` or `AIO/Disposable` |
| `extractionType` | string | no | One or more of `live_resin`, `live_rosin`, `rosin`, `cured_resin`, `full_spectrum`, `distillate` |
| `publishedStatus` | string | no | `any` (default) or `in_stock`, which includes Call to Confirm |
| `includePricing` | boolean | no | Default false. True adds each row's published price |

Returns up to **250 rows**; `total` stays exact past that. Extraction type is read from the product
name, so a name that does not state one is unknown, not "none".

**Errors:** `category_required`, `stores_or_channel_required`, `stores_or_channel_not_both`,
`too_many_stores`, `channel_unsupported`,
`extraction_type_unsupported`, `published_status_unsupported`

---

## find_product_at_store

**Level:** Neobi key

Check whether a store's current menu lists a product, and at what price.

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `store` | string | yes | Store name with its city or street, or a `producerId` |
| `product` | string | conditional | Exact catalogued name. Required unless `query` is given |
| `query` | string | conditional | Free-text wording or a GTIN. Used when `product` is not given |

Write the store name and street **without a comma**: `FivePoint Cannabis 945 General Avenue`.
Wording that matches more than 10 stores returns `store_ambiguous` with candidates. Returns up to
**20 rows**. `not_on_current_menu` means exactly that, not "sold out" or "discontinued".

**Errors:** `store_required`, `product_or_query_required`

---

## get_brand_distribution_share

**Level:** Neobi key

Get a brand's products with the stores listing each one.

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `brand` | string | yes | Exact catalogue spelling, from `search_brands` |
| `province` | string | no | Full name or two-letter code. Omit for national |

`sharePct` is each product's share of the brand's **own** store footprint. It is not a share of the
market or of sales. Returns up to **500 products**; Neobi Pro returns them all.

**Errors:** `brand_required`, `province_unrecognized`

---

## rank_by_distribution

**Level:** Neobi key

Rank brands, products or categories by how many stores list them.

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `dimension` | string | yes | One of `brand`, `product`, `category`, `subcategory` |
| `province` | string | no | Full name or two-letter code. Omit for national |
| `category` | string | no | Scope to one category. Part of the name is enough: `pre-roll` finds Pre-Rolls |
| `limit` | integer | no | Default 10, maximum 100 |

This is a **shelf-presence ranking, not a sales ranking**. Ties share a rank. Ranking by licensed
producer is not available, because the data records the retailer operating the store. Rank by
`brand` instead. The first call on a large province can take around 20 seconds.

**Errors:** `dimension_required`, `dimension_unsupported`

```json
{"name": "rank_by_distribution", "arguments": {"dimension": "brand", "province": "Alberta", "category": "pre-roll", "limit": 3}}
```

```json
{
  "items": [
    {"rank": 1, "label": "Thumbs Up", "value": 530},
    {"rank": 2, "label": "Spinach", "value": 518},
    {"rank": 3, "label": "Weed Me", "value": 515}
  ],
  "lineage": {"filters": {"province": "Alberta", "category": "pre-roll", "dimension": "brand", "rankedBy": "distribution"}, "asOf": "2026-12-12T16:40:19.3479324Z", "...": "..."},
  "...": "..."
}
```

---

# Neobi key: portfolio tools

These answer for the account your key is linked to. The brands come from the key and cannot be
supplied by the client. If a call is refused, see [access.md](access.md#if-a-tool-is-refused).

## get_my_context

**Level:** Neobi key linked to your account, with an active or trial plan

Your role, territory, stores, company brands and plan. Call it first for any question about "my"
brands or stores. No parameters.

---

## get_my_portfolio

**Level:** Neobi key linked to your account, with an active or trial plan and your brands set up

Your brands, how many products are tracked for each, how many stores list them, and which brands
have no catalogue match.

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `province` | string | no | Full name or two-letter code. Omit for national |

---

## find_distribution_gaps

**Level:** Neobi key linked to your account, with an active or trial plan and your brands set up

Rank a province's stores by how much of your portfolio they are missing, with example products.

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `province` | string | yes | Full name or two-letter code |
| `city` | string | no | Only stores in this city |
| `limit` | integer | no | Default 25, maximum 200 |
| `carriesNone` | boolean | no | Only stores listing none of your products |
| `maxCoveragePct` | number | no | Only stores at or below this coverage, 0 to 100 |
| `observedOnly` | boolean | no | Only stores whose menu Neobi observes |
| `minAssortmentSize` | integer | no | Only stores listing at least this many products |
| `compact` | boolean | no | Shorter rows, for long lists |

A store with `menuObserved: false` is missing data, not an opportunity. Opportunity scores
(high or low) are modelled by Neobi and come without sales or unit figures.

**Errors:** `province_required`, `province_unrecognized`, `maxCoveragePct_out_of_range`

---

## get_store_portfolio_detail

**Level:** Neobi key linked to your account, with an active or trial plan and your brands set up

Your coverage at one store by category and brand, with the products it is missing.

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `producerId` | string | yes | Store identifier from `find_distribution_gaps` |
| `province` | string | yes | Province the store trades in |
| `weeks` | integer | no | Look-back window. Default 4 |

**Errors:** `producerId_required`, `province_required`, `province_unrecognized`

---

## find_competitor_whitespace

**Level:** Neobi key linked to your account, with an active or trial plan and your brands set up

List stores that carry a competitor but not one of your brands.

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `competitorBrand` | string | yes | Exact catalogue spelling |
| `myBrand` | string | yes | One of your own portfolio brands |
| `province` | string | no | Full name or two-letter code. Omit for national |
| `category` | string | no | Scopes **both** brands to one category |
| `limit` | integer | no | Omit for up to 500 stores; Neobi Pro returns them all |
| `sort` | string | no | `competitorSkus` (default) or `store` |

**Errors:** `brands_required`, `brand_not_in_portfolio`, `sort_unsupported`

---

# Neobi Pro

## analyze_brand_pod_share

**Level:** Neobi Pro

Analyze a brand's share of available points of distribution (PODs) in a province.

A POD is one SKU listed at one retail store: a brand with 100 SKUs in 300 stores
occupies far more PODs than one with 5 SKUs everywhere.

| Parameter | Type | Required | Notes |
|---|---|---|---|
| `brand` | string | yes | e.g. `"Pure Sunfarms"` |
| `province` | string | yes | Full name or two-letter code |
| `activeSkuCount` | integer | no | Override the observed SKU count |
| `averageDistributionPct` | number | no | Override the observed average distribution % |
| `averageSkusPerRetailer` | number | no | Override the observed average SKUs per retailer |
| `salesMarketSharePct` | number | no | **Your** sales share, for the efficiency index, never sourced from Neobi |

Two frameworks are returned, and they are not the same thing: the `observed` block
counts real distinct store–SKU pairs in Neobi's data; the `brandMetrics` block runs the
classic napkin calculation using Neobi-derived inputs unless you override them. A large
divergence between the two usually means the assumed inputs don't match the market.

Supply `salesMarketSharePct` to get a distribution efficiency index (sales share ÷ POD
share; above 1 means sales share exceeds shelf share). Neobi holds no point-of-sale
data, so that figure can only come from you and is always labelled `caller_supplied`.
Without it, the comparison block is omitted entirely.

Counting rules: a SKU counts once per store however often it is listed; delisted
history is excluded; a listed product momentarily out of stock still occupies its POD;
accessories and non-cannabis items are excluded.

The first call on a large province can take around 30 seconds.

**Errors:** `brand_required`, `province_required`, `province_unrecognized`

---

## get_data_freshness

**Level:** Neobi Pro

Report when each underlying data source was last updated. No parameters. Without Pro, use the
`asOf` date that comes with each answer.

---

## Failure modes worth knowing

| Symptom | Cause | Fix |
|---|---|---|
| "This needs a Neobi key" | The call arrived without a valid key | Check the key and the `Ocp-Apim-Subscription-Key` header. See [access.md](access.md) |
| "This is part of Neobi Pro" | The key's account is not on an active Pro plan or trial | See [access.md](access.md#neobi-pro) |
| A national number when you asked for a province | The province was misspelled | Check `lineage.filters.province` |
| "No stores carry this" for a product or brand you know exists | Loose wording passed to an exact-match tool | Call `search_products` or `search_brands` first |
| `no_store_match` for a store you know exists | A comma between the store name and street | Leave the comma out |
| `dimension_unsupported` | Asked to rank by licensed producer | Rank by `brand` |
| HTTP 429 | Too many requests in a minute | Wait a minute and retry |
| HTTP 403 | Daily limit reached | The `Retry-After` header gives the wait in seconds |
| First call on a large province is slow | An expensive calculation is running | Expected. Give it up to 30 seconds |
