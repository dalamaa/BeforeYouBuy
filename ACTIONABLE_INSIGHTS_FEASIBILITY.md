# BeforeYouBuy — Actionable Risk Intelligence Feasibility Assessment

**Investigation date:** 2026-12-12
**Scope:** CoinGecko Analyst API only; Solana token checks; no application changes made.
**Decision:** **GO for a small, evidence-based context layer. NO-GO for precise price-impact or personal sell-impact estimates in the current MVP.**

## Executive conclusion

CoinGecko can support useful additions to the existing seven checks without introducing a new data provider or a database:

- holder count and distribution percentages;
- an estimated dollar value for a reported holder group, using the reported supply denominator and current token price;
- an identified developer address and its reported holding percentage, when available;
- total token-side reserves and top-pool reserve/activity context;
- recent pool-level buys, sells, seller counts and volume;
- explicit unknown states when a field is missing or not supplied.

CoinGecko cannot, from the tested responses alone, support a reliable promise such as “selling $1,000 would move the price X%” or “you could sell your tokens for $Y.” The API exposes pool balances/composition on request, but the live composition values did not consistently reconcile with the reported price under a simple constant-product calculation. Pool type, fees, routing, aggregation and the meaning of the reported balances therefore need to be verified before showing a modeled exit result.

The recommended MVP is an **evidence-backed context layer**, not a safety score or a trading simulator. It should answer “what could happen to my money?” with plain language, while keeping the calculation, field name, timestamp, source and limitations in the existing technical evidence area.

## Documentation and request setup

The tested requests used the CoinGecko Pro API base URL and the server-only `x-cg-pro-api-key` header. The key was loaded from the local environment and was never printed, returned to the browser, included in a report, or written to this document.

Endpoints tested:

```text
GET https://pro-api.coingecko.com/api/v3/onchain/networks/solana/tokens/{address}/info
GET https://pro-api.coingecko.com/api/v3/onchain/networks/solana/tokens/{address}?include=top_pools
```

For composition testing, the documented optional parameter was also used:

```text
GET .../tokens/{address}?include=top_pools&include_composition=true
```

Official references:

- [Token Info by contract address](https://docs.coingecko.com/reference/token-info-contract-address)
- [Token Data by contract address](https://docs.coingecko.com/reference/token-data-contract-address)
- [CoinGecko API authentication](https://docs.coingecko.com/reference/authentication)
- [CoinGecko API errors and rate limits](https://docs.coingecko.com/reference/errors)

CoinGecko documents holder distribution as beta data. For Solana, its distribution percentages are based on total supply and include wallet types such as exchanges and treasuries; they are not a list of individually identified people or organizations. CoinGecko also documents `include_composition=true` as the way to request base and quote balances/liquidity with top pools.

## Live feasibility test

The existing server-side test harness made both required requests for five representative cases. Authentication passed for all requests that reached CoinGecko. The four valid addresses returned both info and token-data responses. The invalid address returned HTTP 404 for both endpoints.

| Case | Address used | Info | Token data | Top pools | Result |
|---|---|---:|---:|---:|---|
| Established token | Wrapped SOL (`So11111111111111111111111111111111111111112`) | 200 | 200 | 3 | Indexed and data-rich |
| Popular meme token | BONK (`DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263`) | 200 | 200 | 3 | Indexed and data-rich |
| Recently launched token | Coca-Cola (`zSeMJ35cs64gxDJ8L1BUUYxqMyVUWQcsDtnFmPWpump`) | 200 | 200 | 1 | Indexed, unverified, very small market |
| Low-liquidity token | neggy9000 (`6oPDmmj8zknwyLeEcLiSwqoJR4SMoKZYLaWWYCuRpump`) | 200 | 200 | 1 | Indexed, very small market |
| Invalid/nonexistent address | `11111111111111111111111111111111` | 404 | 404 | — | Correctly rejected |

The valid-token snapshots below are sanitized. They contain no credentials.

### Representative field values

| Field | Wrapped SOL | BONK | Coca-Cola | neggy9000 |
|---|---:|---:|---:|---:|
| Holder count | 3,923,406 | 1,015,288 | 2 | 2 |
| Top 10 distribution | 59.5592% | 40.3910% | 100% | 100% |
| 11–20 distribution | 4.5699% | 9.7831% | unavailable | unavailable |
| 21–40 distribution | 3.7953% | 11.6810% | unavailable | unavailable |
| Remaining distribution | 32.0756% | 38.1449% | 0% | 0% |
| Mint authority | `false` | `false` | `false` | `false` |
| Freeze authority | `false` | `false` | `false` | `false` |
| Honeypot field | `null` | `null` | `null` | `null` |
| Developer address | unavailable | present | present | present |
| Developer holding percentage | unavailable | `0.0` | `0.0` | `0.0` |
| Normalized total supply | 14,053,107.4313553 | 87,994,253,719,640.8 | 2,000,000,000 | 2,000,000,000 |
| Price at capture | $57.8651271779 | $0.000001911980901 | $0.0000000005211237312 | $0.00000005898236983 |
| Total token-side reserve | $15,662,559,105.80 | $1,299,282.21 | $0.9344 | $33.6923 |
| 24h volume | $2,022,409,851.10 | $250,248.80 | $364.93 | $398.01 |

The holder and market values are time-sensitive observations from the capture, not fixed properties of the tokens.

## Risk-by-risk feasibility

### 1. Active mint authority

**Classification: VERIFIED when the field is returned.**

- **API field:** `data.attributes.mint_authority`
- **Sample values:** `false` for all four valid test tokens; the field was present and non-null in 4/4.
- **What it establishes:** CoinGecko reports whether the token’s mint authority is active according to the indexed token data.
- **What it cannot establish:** It does not guarantee that the token cannot lose value, that the supply history is honest, or that a different contract or wrapper is not involved. Treat a missing value as unknown.
- **Financial consequence:** If more tokens can be created, existing tokens can represent a smaller share of the total supply. Extra supply can put downward pressure on the value of each token.
- **Beginner explanation:** “No active mint authority was reported. That means this check did not find the ability to create more of this token. It does not make the token safe or profitable.”

### 2. Active freeze authority

**Classification: VERIFIED when the field is returned.**

- **API field:** `data.attributes.freeze_authority`
- **Sample values:** `false` for all four valid test tokens; present and non-null in 4/4.
- **What it establishes:** CoinGecko reports whether the indexed token has an active authority that may freeze token accounts.
- **What it cannot establish:** It does not prove that selling is possible, that the owner is trustworthy, or that other program-level restrictions do not exist. Missing remains unknown.
- **Financial consequence:** If tokens can be frozen, a holder may be unable to move or sell them while the restriction applies.
- **Beginner explanation:** “No active freeze authority was reported. This check did not find a reported power to freeze token accounts. It is not a guarantee that you can sell.”

### 3. Potential selling restrictions / honeypot

**Classification: CONDITIONAL; generally UNKNOWN in the tested set.**

- **API field:** `data.attributes.is_honeypot`
- **Sample values:** `null` for all four valid test tokens; present but null in 4/4.
- **What it establishes:** A non-null value, when supplied by CoinGecko, can be surfaced as the provider’s honeypot result.
- **What it cannot establish:** A null value does not mean the token is sellable. This field does not replace a transaction simulation or a guarantee of future execution under current liquidity and fees.
- **Financial consequence:** A token may appear valuable but you may be unable to sell it, or may receive much less than expected.
- **Beginner explanation:** “We could not verify whether selling is restricted. That does not mean selling will work.”

This must remain an **Unknown** finding unless CoinGecko returns a usable value. Do not turn a missing field into “No issue found.”

### 4. Concentrated token ownership

**Classification: VERIFIED for the reported distribution; CONDITIONAL for interpreting it as control.**

- **API fields:** `data.attributes.holders.count`, `holders.distribution_percentage.top_10`, `top_11_20`, `top_21_40`, `rest`
- **Sample values:** BONK: 1,015,288 holders and top 10 reported at 40.3910%. Coca-Cola and neggy9000: 2 holders and top 10 at 100%. Wrapped SOL: 3,923,406 holders and top 10 at 59.5592%.
- **What it establishes:** CoinGecko reports the share of total supply held by the listed holder groups. It supports a factual statement about reported distribution.
- **What it cannot establish:** The groups are not necessarily independent people. Exchange, treasury, bridge, contract and related wallets can be grouped or counted in ways that do not reveal common control. A high percentage is not proof that holders will sell or coordinate.
- **Financial consequence:** If a small number of wallets control a large share and sell, a large amount of supply could reach the market quickly and push the price down. The check cannot predict that they will sell.
- **Beginner explanation:** “A large share of the token is held in a small reported group. If those holders sell, the price could fall quickly. We cannot tell whether these wallets belong to separate people.”

#### Estimating the reported group’s dollar value

For a reported group, an informative but clearly labeled estimate is:

```text
estimated tokens in group = normalized total supply × distribution percentage
estimated marked value = estimated tokens in group × current token price
```

The estimate uses the API’s normalized supply and current price. It is a **marked value**, not the cash that could be received by selling. It ignores price impact, trading fees, taxes, transfer restrictions, and whether all of the group’s tokens are actually liquid or controlled by one party.

Examples from the capture:

| Token | Reported group | Estimated tokens | Current marked value |
|---|---|---:|---:|
| BONK | Top 10 at 40.3910% | 35,541,759,019,900 | ~$67.96M |
| Coca-Cola | Top 10 at 100% | 2,000,000,000 | ~$1.04 |
| neggy9000 | Top 10 at 100% | 2,000,000,000 | ~$117.96 |

The BONK estimate is useful context but does **not** mean the top ten can sell $67.96M at that price.

### 5. Developer holdings

**Classification: CONDITIONAL.**

- **API fields:** `data.attributes.developer_address`, `developer_holding_percentage`
- **Sample values:** BONK returned a developer address and `0.0%`; Coca-Cola and neggy9000 also returned an address and `0.0%`; Wrapped SOL returned no developer address or percentage.
- **What it establishes:** When present, CoinGecko identifies an address it associates with the developer and reports the holdings percentage it attributes to that address.
- **What it cannot establish:** One address is not every wallet controlled by a developer. A 0% value means 0% was reported for the identified address, not that the creator has no other holdings or influence. An absent address is unknown, not proof of no developer holdings.
- **Financial consequence:** If a creator-linked wallet holds a substantial amount and sells, the price may fall, especially in a small market. The API does not provide a complete creator-wallet investigation.
- **Beginner explanation:** “The identified developer address has [reported percentage]. This does not include every wallet the developer might control, so it is not a complete ownership check.”

### 6. Limited trading liquidity / reserves

**Classification: VERIFIED as reported market context; not a universal sellability guarantee.**

- **API fields:** token-data `total_reserve_in_usd`; pool `reserve_in_usd`, `base_token_balance`, `quote_token_balance`, `base_token_liquidity`, `quote_token_liquidity` when composition is requested.
- **Sample values:** BONK returned total token-side reserves of about $1.30M and three top pools with reserve fields of about $183,976.87, $192,379.17 and $57,646.52. Coca-Cola returned about $0.93 total reserves; neggy9000 about $33.69.
- **What it establishes:** It gives a current, provider-reported view of token-side reserves and selected pool liquidity context. The data can clearly show that a token has very little reported market depth.
- **What it cannot establish:** It does not guarantee that a particular trade will execute at the displayed price. CoinGecko defines `total_reserve_in_usd` as the requested token’s total reserve across pools, not both sides of every pair; it must not be presented as cash available to a seller. Pool selection, routing, fees, taxes and changing balances matter.
- **Financial consequence:** In a shallow market, even a modest sale can move the price sharply, and the seller may receive much less than the displayed value.
- **Beginner explanation:** “Very little trading value was reported in the token’s pools. A sale may move the price a lot, so the amount you receive could be much lower than the number shown now.”

### 7. Recent successful selling activity

**Classification: VERIFIED as reported pool activity; not proof of future sellability.**

- **API fields:** included pool `transactions.h24.sells`, `transactions.h24.sellers`, `transactions.h24.buys`, and `volume_usd.h24`; pool-level `last_trade_timestamp` when supplied.
- **Sample values for BONK:** Across the three returned pools, the displayed 24-hour sell counts summed to 5,614, buys to 4,355, and displayed volume to about $214,961.68. Pool-level seller counts were 1,459, 223 and 697; these are not necessarily distinct sellers across pools.
- **What it establishes:** The selected pools recorded swaps classified as sells during the reported 24-hour period. This is evidence that some sells were recorded recently.
- **What it cannot establish:** It does not prove that the user’s transaction will succeed, that the same liquidity remains, that selling restrictions will not appear, or that the user will receive a particular amount. `unique_traders` is pool-specific and should not be added across pools as a global unique-user count.
- **Financial consequence:** Recent sells are reassuring only in a limited sense; a market can still become illiquid or block a particular seller later.
- **Beginner explanation:** “These pools recorded recent sells. That shows some selling happened, but it does not guarantee that your sale will work or that you will receive today’s displayed price.”

## Price impact and personal selling impact

### What a model would need

For a verified constant-product pool with base-token balance `X`, quote-token balance `Y`, current marginal price `P = Y / X`, and a target price decline `d`, a no-fee model would use:

```text
tokens sold = X × (1 / sqrt(1 - d) - 1)
quote proceeds = Y × (1 - sqrt(1 - d))
average execution price = quote proceeds / tokens sold
post-trade marginal price = P × (1 - d)
```

For a personal sale, the same model can start with a dollar amount `A`, convert it to an input token quantity using the current price, and solve for the resulting pool state. The result would still be a model, not a promise, and would need fees, taxes, routing and other pools to be included.

### Why this is not ready for the MVP

The optional composition response returned composition fields for all eight pools tested (three SOL pools, three BONK pools, one Coca-Cola pool and one neggy9000 pool). However, the live values did not consistently reconcile with the token price under the simple constant-product check:

| Pool tested | Reported base price | Price implied by returned balances and quote price | Difference |
|---|---:|---:|---:|
| BONK/SOL | ~$0.0000019122 | ~$0.0000010370 | -45.77% |
| BONK/USDC | ~$0.0000019166 | ~$0.0000009167 | -52.17% |
| neggy9000/SOL | ~$0.00000005898 | approximately $0.0000000000000002 | approximately -100% |
| Coca-Cola/SOL | ~$0.0000000005211 | approximately $0.0000000000000001 | approximately -100% |

This mismatch means the current evidence is insufficient to claim that the returned balances describe one simple, executable CPMM state. Possible explanations include pool-model differences, composition semantics, pricing timing, decimal handling, concentrated liquidity, or aggregator/indexer behavior; the response alone does not establish which explanation is correct.

Therefore:

- **5/10/25/50% price-impact estimates:** **UNSUPPORTED for a reliable MVP result.** Do not display them as facts.
- **$10/$100/$1,000/$10,000 personal selling impact:** **UNSUPPORTED for a reliable MVP result.** Do not display predicted proceeds or a “you can sell” conclusion.
- **Use of aggregate USD reserve as a substitute for pool balances:** **UNSUPPORTED and misleading.** It cannot answer how much price movement a trade causes.

## Holder concentration and liquidity together

This relationship is valuable but should be presented as context, not as a fabricated score or threshold:

1. Estimate the reported group’s marked value from supply × distribution × current price.
2. Show reported token-side reserves separately.
3. Explain that a large marked holder value relative to reported reserves could make a large sale difficult to absorb.
4. State that this comparison does not show who will sell, how much of the group is controlled together, or the exact price impact.

For BONK, the top-ten marked value was approximately $67.96M while reported total token-side reserves were approximately $1.30M. This is a potentially meaningful mismatch in scale, but it is not a claim that the top ten can sell all $67.96M or that a specific price decline will occur. For the two very small test tokens, the reported top-ten group was 100% of supply, while reserves were approximately $0.93 and $33.69. Those are strong contextual signals of a very small market, not proof that a particular sale is blocked.

Recommended beginner wording:

> “The reported large-holder value is much bigger than the trading reserves we found. If a large holder sells, the price could move sharply. We cannot tell whether those wallets act together or calculate exactly what any one sale would receive.”

Do not use an arbitrary ratio threshold to label this safe or unsafe. Show the underlying values and let the consequence explain the concern.

## How the existing seven checks should evolve

| Existing check | Recommended actionable addition | Status policy |
|---|---|---|
| Freeze authority | Keep authority result and add consequence-first explanation | `false` can be “No issue found” for this check; missing is Unknown |
| Mint authority | Keep authority result and add supply-dilution explanation | `false` can be “No issue found” for this check; missing is Unknown |
| Honeypot / selling restrictions | Surface the provider value only when non-null | Null is Unknown; never convert to “sellable” |
| Holder concentration | Show reported group percentages, holder count, and optional marked value | Contextual Review; never infer coordinated control |
| Developer holdings | Show identified address and its reported percentage separately | Review when available; missing address is Unknown |
| Liquidity / reserves | Show token-side total reserve plus selected-pool context | Market information or Review depending on availability; no threshold-based score |
| Selling activity | Show recorded sells and volume for the relevant period | Market information; never a sellability guarantee |

The current API can continue to power the core report, but the backend should preserve field presence and nulls instead of coercing them to booleans or zeroes. It should also retain the response timestamp and source endpoint for evidence.

## Final classification

| Proposed capability | Classification | MVP decision |
|---|---|---|
| Mint authority | VERIFIED when non-null | Include |
| Freeze authority | VERIFIED when non-null | Include |
| Provider honeypot result | CONDITIONAL | Include with Unknown fallback |
| Holder distribution | VERIFIED as reported distribution; conditional as control | Include with qualification |
| Estimated marked value of reported holder group | CONDITIONAL | Include as an estimate, never as liquid cash |
| Identified developer address and its reported percentage | CONDITIONAL | Include with narrow wording |
| Token-side reserves / pool reserve context | VERIFIED as provider-reported market context | Include |
| Recent pool-level sell activity | VERIFIED as recorded activity | Include with limitation |
| Exact 5/10/25/50% price impact | UNSUPPORTED with current validation | Exclude |
| Exact personal selling outcomes | UNSUPPORTED with current validation | Exclude |
| Liquidity locking protection | UNSUPPORTED by the tested endpoints | Exclude or state explicitly as not checked |
| Creator wallet history | UNSUPPORTED by these endpoints | Exclude or state explicitly as not checked |
| Token impersonation detection | UNSUPPORTED by these endpoints | Exclude or state explicitly as not checked |

## Recommended final MVP scope

Keep the seven-check report and add only the following compact, evidence-backed context:

1. **Holder concentration:** reported holder count, distribution groups, and marked value of the largest reported group where supply and price are present.
2. **Developer holdings:** the identified address and the percentage attributed to that address, with the explicit limitation that other controlled wallets are not covered.
3. **Liquidity:** reported total token-side reserve and top-pool reserve context, clearly described as market depth context rather than cash available to sell.
4. **Selling activity:** recorded 24-hour sells, seller counts and volume from the selected pools, with no aggregation of pool-specific unique traders into a global count.
5. **Unknown handling:** missing, null or stale fields remain Unknown and do not improve a token’s presentation.
6. **Evidence layer:** calculation inputs, formula, current price, supply denominator, percentage, timestamp, endpoint/source and limitations appear only in the existing expandable evidence area.

Do not add a safety score, grade, pass/fail verdict, “safe to buy” recommendation, exact exit proceeds, or exact price-impact percentages. The product’s strongest insight is the understandable connection between reported ownership, available trading reserves and the possible consequence of a large sale—not a false precision estimate.

## Final decision

**GO** for the evidence-backed context additions above. CoinGecko can power the full seven-check MVP plus useful holder, developer, reserve and recent-activity context, provided unknown data stays unknown and every estimate is labeled.

**NO-GO** for precise price-impact and personal selling-impact features until pool semantics and execution modeling are independently validated across the relevant Solana pool types, including fees, taxes, routing, concentrated liquidity and changing state.

No application code, frontend behavior, environment files, Git history or deployment was modified as part of this assessment.
