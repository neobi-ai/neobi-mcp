# Access levels

One address serves every level: `https://neobi-apim-cc.azure-api.net/open`

Your client always sees all 19 tools. A tool above your level answers with the level it needs.

| | No key | Neobi key | Neobi Pro |
|---|---|---|---|
| Tools | 3 | 17 | 19 |
| How to get it | Connect, nothing else | [neobi.io/early-access](https://neobi.io/early-access), or from Neobi if you are a customer | [Ask Neobi](mailto:info@neobi.io). See [below](#neobi-pro) |
| Requests | 20 a minute, 200 a day, per IP address | 60 a minute, 2,000 a day, per key | Same as a Neobi key |
| Stores carrying a brand, a brand's products, competitor whitespace | Not included | Up to 500 rows, with the true total | No 500-row cap |

The service is a preview: no SLA, and names and response shapes may change.

## No key

`search_products`, `search_brands` and `get_market_size`. No account and no sign-in.

## Neobi key

Adds nine market tools and five portfolio tools.

Send the key as a request header:

```
Ocp-Apim-Subscription-Key: YOUR_NEOBI_KEY
```

**Never put the key in the URL, a chat, a screenshot or a file you share.** If a key has been
exposed, write to [info@neobi.io](mailto:info@neobi.io) to have it replaced.

The portfolio tools (`get_my_context`, `get_my_portfolio`, `find_distribution_gaps`,
`get_store_portfolio_detail`, `find_competitor_whitespace`) answer questions about *your* brands,
so they also need:

1. a key linked to your Neobi account,
2. an active or trial plan on that account, and
3. your brands set up in its portfolio (not needed for `get_my_context`).

The portfolio comes from the key. A client cannot ask for someone else's.

## Neobi Pro

A Neobi key unlocks Pro when it is linked to your Neobi account and that account is on an active Pro
plan or trial. There is no separate Pro key and nothing to change in your client. When the plan or
trial ends, the key goes back to the Neobi key level. If your account has Pro but these tools are
still locked, write to [info@neobi.io](mailto:info@neobi.io). What a Pro plan includes:
[neobi.io/plans](https://neobi.io/plans).

Adds `analyze_brand_pod_share` and `get_data_freshness`, and the three lists above without the
500-row cap (up to 10,000 rows). A key never returns estimated
sales or units, on any plan. The high or low opportunity scores are modelled.

## Enterprise

Custom integrations, private data and security controls. [Talk to the team](https://neobi.io/contact).

## If a tool is refused

| Message | What it means |
|---|---|
| "This needs a Neobi key..." | No valid key reached the server. A mistyped key gets the same answer as no key, so check both the key and the header name |
| "This is part of Neobi Pro..." | The tool needs a key linked to an account on an active Pro plan or trial. See [Neobi Pro](#neobi-pro) |
| "This tool needs to know which Neobi customer you are..." | Your key works but is not linked to an account. Ask Neobi to link it |
| `entitlement_required` | The linked account has no active or trial plan |
| `no_portfolio_configured` | No brands are set up on the account yet |
| `no_brand_match` | Brands are set up, but none match the catalogue. Check their spelling with `search_brands` |
| HTTP 429 | Too many requests in a minute. Wait a minute and retry |
| HTTP 403 | Daily limit reached. The `Retry-After` header gives the wait in seconds |

Clients can cache the tool list. After adding a key, start a new chat, or remove and re-add the
connector.
