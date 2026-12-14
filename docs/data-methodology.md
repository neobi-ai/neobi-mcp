# Data methodology

What the numbers mean, where they come from, and what they must not be mistaken for.
This page matters more than the tool list.

## What the data is

Neobi observes **Canadian retail cannabis menus**: the products stores publish, at
what price, across all ten provinces and three territories. Listings are normalized
into one catalogue: inconsistent product names, SKUs, and store records are resolved so
the same product is the same product everywhere it appears.

The market tools return facts about the market, never about a Neobi customer. The five
portfolio tools compare that same market data with your own brands. They need a key linked
to your account, and they only ever answer for that account.

## Freshness

Data refreshes **daily**. Every successful data response carries
`lineage.asOf`: the timestamp of the underlying data, not the time of your request. **Quote `asOf`, not "today."** A stale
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
  something, not how much it sells. A brand in many stores is not necessarily the
  brand selling the most units. Never present these figures as sales market share.
- **No observed sales.** Neobi has no point-of-sale data, and a Neobi key never returns
  estimated sales or units, on any plan. The high or low opportunity scores are modelled.
- **Store counts are distinct retail locations**, not banners, chains, or accounts.
- **Prices are observed retail menu prices**, not wholesale, landed, or promotional
  cost. Placeholder and conflicting prices are removed before averaging, and averages are
  not adjusted for pack size.
- **"Producers" are retail operators.** The `producers` count in `get_market_size` is the
  companies operating stores, not licensed cannabis producers.
- **Store counts move with coverage.** Neobi adds stores over time, so a higher count than
  last month is not proof that a brand or market grew.
- **POD counting** (`analyze_brand_pod_share`): one POD = one SKU listed at one store.
  Delisted history is excluded; a listed product that is momentarily out of stock still
  occupies its POD; accessories and non-cannabis items are excluded.

## Lineage and caveats

Every successful data response includes:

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

- Lists are capped, and each response says so: `total` is the true count and `truncated`
  says whether rows were left out. Quote `total`, not the number of rows. Limits are in
  [tools.md](tools.md).
- Observed menu coverage is broad but not a census; a store without a machine-readable
  menu is not observed.
- The preview carries no SLA, and tool names or response shapes may change before
  general availability.
