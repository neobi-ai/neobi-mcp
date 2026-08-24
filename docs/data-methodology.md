# Data methodology

What the numbers mean, where they come from, and what they must not be mistaken for.
This page matters more than the tool list.

## What the data is

Neobi observes **Canadian retail cannabis menus** — the products stores publish, at
what price, across all ten provinces and three territories. Listings are normalized
into one catalogue: inconsistent product names, SKUs, and store records are resolved so
the same product is the same product everywhere it appears.

The open dataset is market-wide observation. It has no customer or tenant dimension:
every tool takes explicit market inputs (brand, product, province, store, category) and
returns facts about the market, never about any Neobi customer.

## Freshness

Data refreshes **daily**. Every response carries `lineage.asOf` — the timestamp of the
underlying data, not the time of your request. **Quote `asOf`, not "today."** A stale
sync shows up as an old `asOf` rather than as a silently wrong answer; that is the
point of returning it.

`get_market_size` reads a pre-materialized daily summary and usually carries a slightly
later `asOf` than the product-level tools, because the rollup materializes after the
base data.

## How to read the numbers

- **"Carried" means listed on a menu.** A product is carried by a store if it appears
  on that store's published menu. Distribution and pricing are observed from retail
  menus, not from point-of-sale or shipment data.
- **Shelf presence is not market share.** `get_brand_distribution_share`,
  `rank_by_distribution`, and `analyze_brand_pod_share` measure how many stores carry
  something — not how much it sells. A brand in many stores is not necessarily the
  brand selling the most units. Never present these figures as sales market share.
- **No dollar figures.** No tool returns revenue, and none should be made to imply it.
- **Store counts are distinct retail locations**, not banners, chains, or accounts.
- **Prices are observed retail menu prices** — not wholesale, landed, or promotional
  cost. A few listings carry near-zero placeholder prices; treat extreme outliers below
  the average as data artefacts.
- **POD counting** (`analyze_brand_pod_share`): one POD = one SKU listed at one store.
  Delisted history is excluded; a listed product that is momentarily out of stock still
  occupies its POD; accessories and non-cannabis items are excluded.

## Lineage and caveats

Every successful response includes:

```json
"lineage": {
  "source": "Neobi retail menu catalogue",
  "filters": { "province": "Alberta", "...": "as actually applied" },
  "asOf": "2026-08-23T13:22:25",
  "sourceClass": "observed_menu",
  "basis": "Directly observed retail menu listings — what stores publish, not what they sell."
}
```

`sourceClass` distinguishes directly observed data (`observed_menu`) from derived
rollups (`derived_rollup`). Where a result needs qualification, an explicit `caveats`
array travels with it. Agents should surface those caveats, not swallow them.

## Known limitations

- The open preview runs with result caps (500 stores per list, 100 ranking rows) and a
  ~10-minute response cache.
- Observed menu coverage is broad but not a census; a store without a machine-readable
  menu is not observed.
- The preview carries no SLA, and tool names or response shapes may change before
  general availability.
