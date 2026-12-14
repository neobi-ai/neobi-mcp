# Example prompts

Grouped by the access level they need. Replace anything in `[BRACKETS]` first; the rest can be
pasted as it is.

Say "Using Neobi" if your assistant has other sources connected.

## No key

```
How many cannabis stores are there in British Columbia?
How many distinct products are on Canadian menus right now?
Find Pink Kush products in Alberta.
What is the exact catalogue spelling of the brand Spinach, and how many stores list it in Alberta?
We're in 40 Alberta stores. What's that as a share of the province's stores?
```

## Neobi key

**Market structure**

```
What are the 10 most widely distributed pre-roll brands in Alberta?
Which brands have the widest distribution in Ontario vapes?
What are the biggest product categories in Saskatchewan by shelf presence?
```

**Product lookups**

```
How many Alberta stores list Pure Sunfarms Pink Kush 7g?
What does Pure Sunfarms Pink Kush 7g list for across Alberta menus?
Which Calgary stores list Pure Sunfarms Pink Kush 7g cheapest?
```

**Brand footprint**

```
Which Calgary stores carry Spinach?
Which of Spinach's products are in the most Alberta stores?
Which stores carry [BRAND] in Manitoba? (any brand, not only your own)
```

**Store research**

Name a store with its street and no comma, such as "FivePoint Cannabis 945 General Avenue".

```
What does [STORE AND STREET] stock, by category?
Is [STORE AND STREET] priced above or below the provincial average in edibles?
Does [STORE AND STREET] currently list [PRODUCT], and at what price?
```

**Your own portfolio** (needs a key linked to your account, an active or trial plan, and your
brands set up)

```
List my brands and flag any with no catalogue match.
In Alberta, which stores are missing the most of my portfolio?
Which Alberta stores carry [COMPETITOR BRAND] but not [MY BRAND]?
```

## Neobi Pro

These need a key linked to an account on an active Pro plan or trial. See [access.md](../docs/access.md#neobi-pro).

```
What share of Alberta's available points of distribution does Pure Sunfarms have?
Our sales share in Ontario is 4.2%. Is [BRAND]'s shelf presence ahead of or behind that?
When was each Neobi data source last updated?
```

## What not to ask

These are outside the data. Expect the assistant to say so rather than guess:

- Units sold, revenue or sales market share. Neobi observes menus only
- Wholesale, landed or promotional pricing
- The US, or any market outside Canada
- A ranking of licensed producers. The data can't support it, so rank by brand
