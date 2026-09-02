# Access model

Access grows with context. The open tier is the product this repository documents;
authenticated tiers add organization context on top of the same data foundation.

## Open (current — what this repo documents)

Public, read-only market observation.

| | |
|---|---|
| Endpoint | `https://neobi-apim-cc.azure-api.net/open` |
| Credentials | **None** — no account, no API key |
| Tools | 9 read-only market tools |
| Rate limit | 60 requests/min and 2,000/day, per caller IP |
| Result caps | 500 stores per list, 100 ranking rows |
| Caching | ~10 minutes |
| Status | Preview — no SLA; names and shapes may change |

If abuse controls ever require a key for the open tier, the intent is a self-service
developer identifier for rate limiting — not a paid subscription.

## Customer (authenticated)

Neobi customers get portfolio-aware intelligence on a separate authenticated MCP
server: their brands, their distribution gaps, their competitive whitespace — questions
that only make sense with organization context. The open tier can never see or infer
any of that; the two run as separate servers precisely so an anonymous agent only
discovers tools it can actually call.

Interested? [Book a demo](https://neobi.io/book-demo) or write to
[info@neobi.io](mailto:info@neobi.io).

## Enterprise

Licensed and private datasets, organization context, CRM and sales-data integration,
security review, and support. [Talk to the team](https://neobi.io/contact).

## Roadmap

**OAuth for authenticated tiers.** The intended connection path is: agent connects →
sign in to Neobi → OAuth authorization → organization and entitlement context. That is
also what unlocks connector ecosystems that require OAuth with dynamic client
registration.
