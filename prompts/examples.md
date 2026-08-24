# Example prompts

Real questions the open tools answer well, grouped by the kind of work they support.
Paste any of these into a connected agent as-is.

## Market structure

```
What are the 10 most widely distributed pre-roll brands in Alberta?
Which brands have the widest distribution in Ontario vapes?
How many cannabis stores are there in British Columbia?
How many distinct products are on Canadian menus right now?
What are the biggest product categories in Saskatchewan by shelf presence?
```

## Product lookups

```
Find Pink Kush products in Alberta.
How many stores carry Pure Sunfarms Pink Kush 7g?
What does GTIN 628188000133 sell for across Alberta menus?
Which stores list this product cheapest in Calgary?
```

## Brand footprint

```
Which Alberta stores carry Spinach?
Compare Back Forty and SHRED's store counts in Alberta pre-rolls.
What share of Alberta's available points of distribution does Pure Sunfarms occupy?
Which of Spinach's products are in the most stores?
```

## Account research

```
What does store X stock, by category?
Is store X priced above or below the provincial average in edibles?
Which stores carry my competitor's brand in Manitoba? (any brand — this is public observation)
```

## Grounded comparisons

```
We're in 40 Alberta stores. What's that as a share of the province?
(The agent should call get_market_size for the denominator first.)

Our sales share in Ontario is 4.2%. Is our shelf presence ahead or behind that?
(The agent should pass salesMarketSharePct to analyze_brand_pod_share.)
```

## What NOT to ask

These are outside the open dataset — expect the agent to say so rather than guess:

- Anything about units sold, revenue, or sales market share (menu observation only)
- Wholesale, landed, or promotional pricing
- US or non-Canadian markets
- A ranking of licensed producers (the data can't support it; rank by brand instead)
