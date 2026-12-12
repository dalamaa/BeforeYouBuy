# BeforeYouBuy — Final independent validation

**Validation run:** 2026-12-12T09:00:16.349Z  
**Application commit under test:** 3c5154cea011f8c36c16a43becaf9b70ad61fb1f  
**Data source:** CoinGecko Analyst API through the existing server-side report handler; credentials were loaded from `.env` and are not included here.

## Decision before testing

This revalidation evaluates the revised release without demo-address exceptions. The screening rules were fixed before this fresh sample: active mint/freeze authority and a positive CoinGecko selling-restriction flag are concerns; missing values are Not verified; reported reserves below $100, 10 or fewer reported holders, top-10 concentration at or above 90%, and developer-linked holdings at or above 10% are conservative concern indicators; other numeric market observations remain context. These rules are screening heuristics, not externally validated fraud standards and do not establish safety.

The discovery sample immediately before this revalidation found seven general interpretation gaps under the former no-threshold baseline, including Coca-Cola's $0.93 reserve / two-holder result and other one-to-six-holder results. The underlying rules were corrected centrally; no token-specific exception was added. This fresh sample tests the revised rules.

## Selection method

CoinGecko's active coins/list?include_platform=true inventory returned **20924** listed assets, of which **6913** had a Solana platform address after excluding the five curated demo addresses. I selected 30 previously untested addresses using a deterministic seeded shuffle dated 2026-12-12-revalidation. The sample was drawn from CoinGecko market-category intersections for stablecoins, Solana meme coins, wrapped tokens, Token-2022 and the Solana ecosystem, plus a random full-inventory bucket. No token was removed because its result was inconvenient; every selected address is listed below with its outcome. Category membership describes the selection pool, not a claim about token safety.

Fresh independent sample outcome: **30/30** generated reports; **0/30** requests did not produce a report. Failed requests remain recorded and were not treated as safe.

## Five curated demo tokens

### Coca-Cola (Coca-Cola)
- Address: `zSeMJ35cs64gxDJ8L1BUUYxqMyVUWQcsDtnFmPWpump`
- Selection bucket: curated_demo
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **$0.93 in reported reserves; 100% of supply in the top 10 wallet groups.**
- Generated summary: CoinGecko reports $0.93 in token-side reserves across 1 returned pool. That is below the $100 consumer screening level, so even a modest sale may move the price; an actual quote is still needed. CoinGecko reports only 2 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. COCA-COLA recorded 147 sales in the past 24 hours. Its 10 largest wallet groups hold 100% of its supply.
- Generated interpretation: CoinGecko reports $0.93 in token-side reserves across 1 returned pool. That is below the $100 consumer screening level, so even a modest sale may move the price; an actual quote is still needed. CoinGecko reports only 2 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. The 10 largest wallet groups hold 100% of the supply. That shows concentration, not intent.
- Counts: concern=2; unknown=1; information=1; favorable=3
- Findings:
  - **Liquidity / reserves** — Risk detected; Is there money available for trading?; value=0.934426953652359 | result=$0.93 | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: Coca-Cola / SOL; Top-10 marked value: $1.0422474624; Reserve comparison: Top-10 marked value is 1.1x the token reserve; explanation: CoinGecko reports $0.93 in token-side reserves across 1 returned pool. That is below the $100 consumer screening level, so even a modest sale may move the price; an actual quote is still needed.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=147 | result=147 sells in 24h | detail=152 buys · 18 seller counts · $364.93 volume | supporting=Recorded token buys: 152; Seller counts across pools: 18; 24h volume across returned pools: $364.929213659; CoinGecko token-wide 24h volume: $364.929213659; explanation: CoinGecko recorded 147 sells, 152 buys and $364.93 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected; Do a few wallets control a large share?; value=100.0 | result=100% | detail=approximately 2.0 billion tokens · approximately $1.04 marked | supporting=Holder count: 2; Supply denominator: 2,000,000,000 tokens (data.attributes.normalized_total_supply); Current token price: $0.0000000005211237312; Estimated top-10 token quantity: 2,000,000,000; Estimated top-10 marked value: $1.0422474624; Returned token reserve: $0.934426953652; explanation: CoinGecko reports only 2 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: 6jgadv...V8cgBb; Supply denominator: 2,000,000,000 tokens (data.attributes.normalized_total_supply); Current token price: $0.0000000005211237312; Estimated token quantity: 0; Estimated marked value: $0; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $0.93 in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Wrapped SOL (SOL)
- Address: `So11111111111111111111111111111111111111112`
- Selection bucket: curated_demo
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: SOL recorded 261 sales in the past 24 hours. Its 10 largest wallet groups hold 59.62% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 59.62% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=2; information=3; favorable=2
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=15661247148.894188 | result=$15.66 billion | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: MONERO / SOL; Top-10 marked value: $483,560,410.833; Reserve comparison: Top-10 marked value is 0.0x the token reserve; explanation: Trading reserves total $15.66 billion across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=261 | result=261 sells in 24h | detail=713 buys · 24 seller counts · $17.66 million volume | supporting=Recorded token buys: 713; Seller counts across pools: 24; 24h volume across returned pools: $17,657,250.5923; CoinGecko token-wide 24h volume: $2,031,239,249.94; explanation: CoinGecko recorded 261 sells, 713 buys and $17.66 million in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=59.6212 | result=59.62% | detail=approximately 8.4 million tokens · approximately $483.56 million marked | supporting=Holder count: 3,923,752; Supply denominator: 14,035,631.8384231 tokens (data.attributes.normalized_total_supply); Current token price: $57.7853911135; Estimated top-10 token quantity: 8,368,212.12964991; Estimated top-10 marked value: $483,560,410.833; Returned token reserve: $15,661,247,148.9; explanation: The 10 largest wallet groups hold approximately 8.4 million tokens, marked at approximately $483.56 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $15.66 billion in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.

### USD Coin (USDC)
- Address: `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v`
- Selection bucket: curated_demo
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **The issuer can create more tokens and freeze token accounts.**
- Generated summary: An active mint authority could create more tokens and reduce each token's share. An active freeze authority could stop you from moving or selling these tokens. USDC recorded 438 sales in the past 24 hours. Its 10 largest wallet groups hold 42.19% of its supply.
- Generated interpretation: An active freeze authority could stop you from moving or selling these tokens. An active mint authority could create more tokens and reduce each token's share. The 10 largest wallet groups hold 42.19% of the supply. That shows concentration, not intent.
- Counts: concern=2; unknown=2; information=3; favorable=0
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=296316917.96042734 | result=$296.32 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: Stellar / USDC; Top-10 marked value: $3,590,395,104.19; Reserve comparison: Top-10 marked value is 12.1x the token reserve; explanation: Trading reserves total $296.32 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=438 | result=438 sells in 24h | detail=862 buys · 15 seller counts · $14.90 million volume | supporting=Recorded token buys: 862; Seller counts across pools: 15; 24h volume across returned pools: $14,897,331.2784; CoinGecko token-wide 24h volume: $446,623,669.433; explanation: CoinGecko recorded 438 sells, 862 buys and $14.90 million in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Mint authority** — Risk detected; Can someone create more tokens?; value=yes | result=Yes; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=42.1929 | result=42.19% | detail=approximately 3.6 billion tokens · approximately $3.59 billion marked | supporting=Holder count: 9,681,463; Supply denominator: 8,497,414,770.8075 tokens (data.attributes.normalized_total_supply); Current token price: $1.0014195128; Estimated top-10 token quantity: 3,585,305,716.8320374; Estimated top-10 marked value: $3,590,395,104.19; Returned token reserve: $296,316,917.96; explanation: The 10 largest wallet groups hold approximately 3.6 billion tokens, marked at approximately $3.59 billion at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Freeze authority** — Risk detected; Can someone freeze my tokens?; value=yes | result=Yes; explanation: An active freeze authority could stop you from moving or selling these tokens.
- Generated next steps:
  - Find out who controls the freeze authority and why they can freeze token accounts.
  - Find out who can create additional tokens and whether new issuance is controlled.
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $296.32 million in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.

### Bonk (Bonk)
- Address: `DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263`
- Selection bucket: curated_demo
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: BONK recorded 5,453 sales in the past 24 hours. Its 10 largest wallet groups hold 40.39% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 40.39% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=1; information=3; favorable=3
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=1300758.1560383562 | result=$1.30 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: Bonk / SOL; Top-10 marked value: $67,551,338.7654; Reserve comparison: Top-10 marked value is 51.9x the token reserve; explanation: Trading reserves total $1.30 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=5453 | result=5,453 sells in 24h | detail=4,273 buys · 2,330 seller counts · $204.88 thousand volume | supporting=Recorded token buys: 4,273; Seller counts across pools: 2,330; 24h volume across returned pools: $204,875.689311; CoinGecko token-wide 24h volume: $236,604.831695; explanation: CoinGecko recorded 5,453 sells, 4,273 buys and $204.88 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=40.3856 | result=40.39% | detail=approximately 35.5 trillion tokens · approximately $67.55 million marked | supporting=Holder count: 1,015,283; Supply denominator: 87,994,253,719,639.8 tokens (data.attributes.normalized_total_supply); Current token price: $0.000001900873029; Estimated top-10 token quantity: 35,537,007,330,198.85; Estimated top-10 marked value: $67,551,338.7654; Returned token reserve: $1,300,758.15604; explanation: The 10 largest wallet groups hold approximately 35.5 trillion tokens, marked at approximately $67.55 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: ERo5Ri...6DmDQG; Supply denominator: 87,994,253,719,639.8 tokens (data.attributes.normalized_total_supply); Current token price: $0.000001900873029; Estimated token quantity: 0; Estimated marked value: $0; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $1.30 million in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Don't Jeet This (DJT)
- Address: `4KQQryJ97msTZFAhJSeYACLH8RmgAjQuLpN2NZTRpump`
- Selection bucket: curated_demo
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **100% of supply in the top 10 wallet groups.**
- Generated summary: CoinGecko reports only 1 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. DJT recorded 21 sales in the past 24 hours. Its 10 largest wallet groups hold 100% of its supply. Mint and freeze authorities are disabled.
- Generated interpretation: CoinGecko reports only 1 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. The 10 largest wallet groups hold 100% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=1; unknown=1; information=2; favorable=3
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=1323.4618803111234 | result=$1.32 thousand | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: DJT / SOL; Top-10 marked value: $1,668.720061; Reserve comparison: Top-10 marked value is 1.3x the token reserve; explanation: Trading reserves total $1.32 thousand across 1 returned pool. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=21 | result=21 sells in 24h | detail=22 buys · 10 seller counts · $773.85 volume | supporting=Recorded token buys: 22; Seller counts across pools: 10; 24h volume across returned pools: $773.854969229; CoinGecko token-wide 24h volume: $773.854969229; explanation: CoinGecko recorded 21 sells, 22 buys and $773.85 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected; Do a few wallets control a large share?; value=100.0 | result=100% | detail=approximately 1.0 billion tokens · approximately $1.67 thousand marked | supporting=Holder count: 1; Supply denominator: 1,000,000,000 tokens (data.attributes.normalized_total_supply); Current token price: $0.000001668720061; Estimated top-10 token quantity: 1,000,000,000; Estimated top-10 marked value: $1,668.720061; Returned token reserve: $1,323.46188031; explanation: CoinGecko reports only 1 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: 2SssDA...fbE8GN; Supply denominator: 1,000,000,000 tokens (data.attributes.normalized_total_supply); Current token price: $0.000001668720061; Estimated token quantity: 0; Estimated marked value: $0; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $1.32 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

## Independent validation cases

### USDtb (USDtb)
- Address: `8yXrtJ54jZtE84xEBzTESKuegjcAkAuDrdAhRd8i8n3T`
- Selection bucket: stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **100% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 30.3 million tokens; the dollar value is unavailable because the current token price was not reported. A large sale could push the price down. Its 10 largest wallet groups hold 100% of its supply. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 30.3 million tokens; the dollar value is unavailable because the current token price was not reported. A large sale could push the price down. The 10 largest wallet groups hold 100% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=1; unknown=6; information=0; favorable=0
- Findings:
  - **Liquidity / reserves** — Not verified; Is there money available for trading?; value=Not reported | result=Unknown | supporting=Returned pools: 0; explanation: CoinGecko did not report trading reserves.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected; Do a few wallets control a large share?; value=99.9994 | result=100% | detail=approximately 30.3 million tokens · marked value unavailable | supporting=Holder count: 24; Supply denominator: 30,271,706.74 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 30,271,525.10975956; Estimated top-10 marked value: Not available; Returned token reserve: Not reported; explanation: The 10 largest wallet groups hold approximately 30.3 million tokens; the dollar value is unavailable because the current token price was not reported. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - No trading-reserve figure was reported; get an actual swap quote before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Liquidity / reserves: CoinGecko did not report trading reserves.
  - Selling activity: CoinGecko did not provide enough pool activity to confirm recent sales.
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### CASH (CASH)
- Address: `CASHx9KJUStyftLFWGvEVf59SGeG9sh5FfcnZMVPCASH`
- Selection bucket: stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: CASH recorded 23,210 sales in the past 24 hours. Its 10 largest wallet groups hold 80.03% of its supply. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 80.03% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=4; information=3; favorable=0
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=685222.8914891415 | result=$685.22 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: CASH / USDC; Top-10 marked value: $108,656,362.662; Reserve comparison: Top-10 marked value is 158.6x the token reserve; explanation: Trading reserves total $685.22 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=23210 | result=23,210 sells in 24h | detail=14,892 buys · 9,050 seller counts · $3.49 million volume | supporting=Recorded token buys: 14,892; Seller counts across pools: 9,050; 24h volume across returned pools: $3,489,043.01432; CoinGecko token-wide 24h volume: $7,862,306.05635; explanation: CoinGecko recorded 23,210 sells, 14,892 buys and $3.49 million in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=80.0306 | result=80.03% | detail=approximately 108.5 million tokens · approximately $108.66 million marked | supporting=Holder count: 833,831; Supply denominator: 135,517,761.523227 tokens (data.attributes.normalized_total_supply); Current token price: $1.0018503873; Estimated top-10 token quantity: 108,455,677.65360773; Estimated top-10 marked value: $108,656,362.662; Returned token reserve: $685,222.891489; explanation: The 10 largest wallet groups hold approximately 108.5 million tokens, marked at approximately $108.66 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $685.22 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### Compounding Open Dollar (cUSDO)
- Address: `BnANu5CtUogLqcvBNByJuwaRvRxNtVuDcAytwjsUUtqs`
- Selection bucket: stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **$0.00 in reported reserves; 100% of supply in the top 10 wallet groups.**
- Generated summary: CoinGecko reports $0.00 in token-side reserves across 0 returned pools. That is below the $100 consumer screening level, so even a modest sale may move the price; an actual quote is still needed. The 10 largest wallet groups hold approximately 1.5 thousand tokens; the dollar value is unavailable because the current token price was not reported. A large sale could push the price down. Its 10 largest wallet groups hold 100% of its supply. Selling restrictions remain unverified.
- Generated interpretation: CoinGecko reports $0.00 in token-side reserves across 0 returned pools. That is below the $100 consumer screening level, so even a modest sale may move the price; an actual quote is still needed. The 10 largest wallet groups hold approximately 1.5 thousand tokens; the dollar value is unavailable because the current token price was not reported. A large sale could push the price down. The 10 largest wallet groups hold 100% of the supply. That shows concentration, not intent.
- Counts: concern=2; unknown=5; information=0; favorable=0
- Findings:
  - **Liquidity / reserves** — Risk detected; Is there money available for trading?; value=0 | result=$0.00 | detail=0 returned pools · token-side reserve | supporting=Returned pools: 0; Pool used: Not reported; Top-10 marked value: Not available; Reserve comparison: Not available; explanation: CoinGecko reports $0.00 in token-side reserves across 0 returned pools. That is below the $100 consumer screening level, so even a modest sale may move the price; an actual quote is still needed.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected; Do a few wallets control a large share?; value=99.9985 | result=100% | detail=approximately 1.5 thousand tokens · marked value unavailable | supporting=Holder count: 16; Supply denominator: 1,501.038311 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 1,501.01579543; Estimated top-10 marked value: Not available; Returned token reserve: $0; explanation: The 10 largest wallet groups hold approximately 1.5 thousand tokens; the dollar value is unavailable because the current token price was not reported. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $0.00 in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Selling activity: CoinGecko did not provide enough pool activity to confirm recent sales.
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### Frax USD (frxUSD)
- Address: `GzX1ireZDU865FiMaKrdVB1H6AE8LAqWYCg6chrMrfBw`
- Selection bucket: stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **99.93% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 349.8 thousand tokens, marked at approximately $346.99 thousand at the current price. A large sale could push the price down. FRXUSD recorded 44 sales in the past 24 hours. Its 10 largest wallet groups hold 99.93% of its supply. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 349.8 thousand tokens, marked at approximately $346.99 thousand at the current price. A large sale could push the price down. The 10 largest wallet groups hold 99.93% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=459.3205025792432 | result=$459.32 | detail=2 returned pools · token-side reserve | supporting=Returned pools: 2; Pool used: frxUSD / USDC; Top-10 marked value: $346,988.719687; Reserve comparison: Top-10 marked value is 755.4x the token reserve; explanation: Trading reserves total $459.32 across 2 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=44 | result=44 sells in 24h | detail=42 buys · 21 seller counts · $41.93 volume | supporting=Recorded token buys: 42; Seller counts across pools: 21; 24h volume across returned pools: $41.9285910253; CoinGecko token-wide 24h volume: $41.9285910253; explanation: CoinGecko recorded 44 sells, 42 buys and $41.93 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected; Do a few wallets control a large share?; value=99.9341 | result=99.93% | detail=approximately 349.8 thousand tokens · approximately $346.99 thousand marked | supporting=Holder count: 147; Supply denominator: 350,080.44335759 tokens (data.attributes.normalized_total_supply); Current token price: $0.9918221444; Estimated top-10 token quantity: 349,849.74034541; Estimated top-10 marked value: $346,988.719687; Returned token reserve: $459.320502579; explanation: The 10 largest wallet groups hold approximately 349.8 thousand tokens, marked at approximately $346.99 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $459.32 in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### CAD Digital Inc (CADD)
- Address: `Az9eyxEaiZD9AX4j5nP19Cm79eyfNriTuddMSQmLNEBm`
- Selection bucket: stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **99.80% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 82.8 thousand tokens, marked at approximately $58.39 thousand at the current price. A large sale could push the price down. CADD recorded 0 sales in the past 24 hours. Its 10 largest wallet groups hold 99.80% of its supply. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 82.8 thousand tokens, marked at approximately $58.39 thousand at the current price. A large sale could push the price down. The 10 largest wallet groups hold 99.80% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=55202.39948496172 | result=$55.20 thousand | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: CADD / USDC; Top-10 marked value: $58,390.8437078; Reserve comparison: Top-10 marked value is 1.1x the token reserve; explanation: Trading reserves total $55.20 thousand across 1 returned pool. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=0 | result=0 sells in 24h | detail=0 buys · 0 seller counts · $0.00 volume | supporting=Recorded token buys: 0; Seller counts across pools: 0; 24h volume across returned pools: $0; CoinGecko token-wide 24h volume: $0; explanation: CoinGecko recorded 0 sells, 0 buys and $0.00 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected; Do a few wallets control a large share?; value=99.7951 | result=99.80% | detail=approximately 82.8 thousand tokens · approximately $58.39 thousand marked | supporting=Holder count: 48; Supply denominator: 82,998.023043 tokens (data.attributes.normalized_total_supply); Current token price: $0.7049653721; Estimated top-10 token quantity: 82,827.96009378; Estimated top-10 marked value: $58,390.8437078; Returned token reserve: $55,202.399485; explanation: The 10 largest wallet groups hold approximately 82.8 thousand tokens, marked at approximately $58.39 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $55.20 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### The Black Bull (ANSEM)
- Address: `9cRCn9rGT8V2imeM2BaKs13yhMEais3ruM3rPvTGpump`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: ANSEM recorded 3,684 sales in the past 24 hours. Its 10 largest wallet groups hold 59.56% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 59.56% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=1; information=3; favorable=3
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=584754.8799913547 | result=$584.75 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: ANSEM / SOL; Top-10 marked value: $10,532,092.2879; Reserve comparison: Top-10 marked value is 18.0x the token reserve; explanation: Trading reserves total $584.75 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=3684 | result=3,684 sells in 24h | detail=4,244 buys · 1,307 seller counts · $558.98 thousand volume | supporting=Recorded token buys: 4,244; Seller counts across pools: 1,307; 24h volume across returned pools: $558,975.169262; CoinGecko token-wide 24h volume: $566,329.668695; explanation: CoinGecko recorded 3,684 sells, 4,244 buys and $558.98 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=59.5625 | result=59.56% | detail=approximately 594.0 million tokens · approximately $10.53 million marked | supporting=Holder count: 152,741; Supply denominator: 997,350,710.003916 tokens (data.attributes.normalized_total_supply); Current token price: $0.01772939177; Estimated top-10 token quantity: 594,047,016.6460824; Estimated top-10 marked value: $10,532,092.2879; Returned token reserve: $584,754.879991; explanation: The 10 largest wallet groups hold approximately 594.0 million tokens, marked at approximately $10.53 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: yHCxHB...cx6PRe; Supply denominator: 997,350,710.003916 tokens (data.attributes.normalized_total_supply); Current token price: $0.01772939177; Estimated token quantity: 0; Estimated marked value: $0; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $584.75 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### KET (KET)
- Address: `9Pfync3ejPC9eHqVzq3nYQJAhyhjqpnB9UsaSfLxpump`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: KET recorded 252 sales in the past 24 hours. Its 10 largest wallet groups hold 26.64% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 26.64% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=1; information=3; favorable=3
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=66689.50541733997 | result=$66.69 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: KET / SOL; Top-10 marked value: $256,783.63123; Reserve comparison: Top-10 marked value is 3.9x the token reserve; explanation: Trading reserves total $66.69 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=252 | result=252 sells in 24h | detail=294 buys · 114 seller counts · $24.74 thousand volume | supporting=Recorded token buys: 294; Seller counts across pools: 114; 24h volume across returned pools: $24,744.5495039; CoinGecko token-wide 24h volume: $24,820.9722802; explanation: CoinGecko recorded 252 sells, 294 buys and $24.74 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=26.6413 | result=26.64% | detail=approximately 266.4 million tokens · approximately $256.78 thousand marked | supporting=Holder count: 6,032; Supply denominator: 999,967,797.082761 tokens (data.attributes.normalized_total_supply); Current token price: $0.0009638865246; Estimated top-10 token quantity: 266,404,420.72420964; Estimated top-10 marked value: $256,783.63123; Returned token reserve: $66,689.5054173; explanation: The 10 largest wallet groups hold approximately 266.4 million tokens, marked at approximately $256.78 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: jtsmEH...C2VBF2; Supply denominator: 999,967,797.082761 tokens (data.attributes.normalized_total_supply); Current token price: $0.0009638865246; Estimated token quantity: 0; Estimated marked value: $0; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $66.69 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Pudgy Penguins (PENGU)
- Address: `2zMMhcVQEXDtdE6vsFS7S7D5oUodfJHE8vd1gnBouauv`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: PENGU recorded 1,332 sales in the past 24 hours. Its 10 largest wallet groups hold 42.83% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 42.83% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=1; information=3; favorable=3
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=2189046.8094535363 | result=$2.19 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: PENGU / SOL; Top-10 marked value: $106,373,700.907; Reserve comparison: Top-10 marked value is 48.6x the token reserve; explanation: Trading reserves total $2.19 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=1332 | result=1,332 sells in 24h | detail=1,521 buys · 205 seller counts · $233.68 thousand volume | supporting=Recorded token buys: 1,521; Seller counts across pools: 205; 24h volume across returned pools: $233,684.739838; CoinGecko token-wide 24h volume: $454,694.446659; explanation: CoinGecko recorded 1,332 sells, 1,521 buys and $233.68 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=42.8347 | result=42.83% | detail=approximately 32.9 billion tokens · approximately $106.37 million marked | supporting=Holder count: 562,087; Supply denominator: 76,722,767,453.2293 tokens (data.attributes.normalized_total_supply); Current token price: $0.003236788183; Estimated top-10 token quantity: 32,863,967,270.288406; Estimated top-10 marked value: $106,373,700.907; Returned token reserve: $2,189,046.80945; explanation: The 10 largest wallet groups hold approximately 32.9 billion tokens, marked at approximately $106.37 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: 3FmcW3...b8RVRo; Supply denominator: 76,722,767,453.2293 tokens (data.attributes.normalized_total_supply); Current token price: $0.003236788183; Estimated token quantity: 0; Estimated marked value: $0; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $2.19 million in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### aura (aura)
- Address: `DtR4D9FtVoTX2569gaL837ZgrB6wNjj6tkmnX9Rdk9B2`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: AURA recorded 103 sales in the past 24 hours. Its 10 largest wallet groups hold 19.91% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 19.91% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=2; information=3; favorable=2
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=519633.30271592975 | result=$519.63 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: aura / SOL; Top-10 marked value: $645,093.304966; Reserve comparison: Top-10 marked value is 1.2x the token reserve; explanation: Trading reserves total $519.63 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=103 | result=103 sells in 24h | detail=113 buys · 62 seller counts · $14.30 thousand volume | supporting=Recorded token buys: 113; Seller counts across pools: 62; 24h volume across returned pools: $14,302.0243337; CoinGecko token-wide 24h volume: $14,327.9007375; explanation: CoinGecko recorded 103 sells, 113 buys and $14.30 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=19.9088 | result=19.91% | detail=approximately 191.8 million tokens · approximately $645.09 thousand marked | supporting=Holder count: 37,401; Supply denominator: 963,239,998.577527 tokens (data.attributes.normalized_total_supply); Current token price: $0.003363898959; Estimated top-10 token quantity: 191,769,524.8368027; Estimated top-10 marked value: $645,093.304966; Returned token reserve: $519,633.302716; explanation: The 10 largest wallet groups hold approximately 191.8 million tokens, marked at approximately $645.09 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $519.63 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.

### Manifesting (MANIFEST)
- Address: `BCdwQBAn8dYB5YjTsoB6TdHAWokxv28k2oZUodERpump`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: MANIFEST recorded 395 sales in the past 24 hours. Its 10 largest wallet groups hold 19.88% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 19.88% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=1; information=4; favorable=2
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=90341.44177377847 | result=$90.34 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: MANIFEST / SOL; Top-10 marked value: $337,466.975329; Reserve comparison: Top-10 marked value is 3.7x the token reserve; explanation: Trading reserves total $90.34 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=395 | result=395 sells in 24h | detail=411 buys · 190 seller counts · $59.41 thousand volume | supporting=Recorded token buys: 411; Seller counts across pools: 190; 24h volume across returned pools: $59,413.8915634; CoinGecko token-wide 24h volume: $59,443.5049403; explanation: CoinGecko recorded 395 sells, 411 buys and $59.41 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=19.8819 | result=19.88% | detail=approximately 178.9 million tokens · approximately $337.47 thousand marked | supporting=Holder count: 35,063; Supply denominator: 899,990,860.788776 tokens (data.attributes.normalized_total_supply); Current token price: $0.001885972234; Estimated top-10 token quantity: 178,935,282.95116368; Estimated top-10 marked value: $337,466.975329; Returned token reserve: $90,341.4417738; explanation: The 10 largest wallet groups hold approximately 178.9 million tokens, marked at approximately $337.47 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=1.0 | result=1% reported | detail=9.0 million tokens · $16.97 thousand marked | supporting=Developer address: 49tH7F...CrQjLk; Supply denominator: 899,990,860.788776 tokens (data.attributes.normalized_total_supply); Current token price: $0.001885972234; Estimated token quantity: 8,999,908.60788776; Estimated marked value: $16,973.577743; explanation: The identified address holds approximately 9.0 million tokens, marked at approximately $16.97 thousand at the current price. This is below the 10% screening level, but other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $90.34 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Samoyed Coin (SAMO)
- Address: `7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: SAMO recorded 594 sales in the past 24 hours. Its 10 largest wallet groups hold 42.56% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 42.56% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=2; information=3; favorable=2
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=81457.62102260292 | result=$81.46 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: SAMO / USDC; Top-10 marked value: $497,084.428128; Reserve comparison: Top-10 marked value is 6.1x the token reserve; explanation: Trading reserves total $81.46 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=594 | result=594 sells in 24h | detail=565 buys · 146 seller counts · $16.86 thousand volume | supporting=Recorded token buys: 565; Seller counts across pools: 146; 24h volume across returned pools: $16,859.2617174; CoinGecko token-wide 24h volume: $18,052.9584727; explanation: CoinGecko recorded 594 sells, 565 buys and $16.86 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=42.5634 | result=42.56% | detail=approximately 2.4 billion tokens · approximately $497.08 thousand marked | supporting=Holder count: 70,250; Supply denominator: 5,736,216,251.1771 tokens (data.attributes.normalized_total_supply); Current token price: $0.000203595573; Estimated top-10 token quantity: 2,441,528,667.8535137; Estimated top-10 marked value: $497,084.428128; Returned token reserve: $81,457.6210226; explanation: The 10 largest wallet groups hold approximately 2.4 billion tokens, marked at approximately $497.08 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $81.46 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.

### OFFICIAL TRUMP (TRUMP)
- Address: `6p6xgHyF7AeE6TZkSmFsko444wqoP15icUSqi2jfGiPN`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: TRUMP recorded 4,967 sales in the past 24 hours. Its 10 largest wallet groups hold 87.62% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 87.62% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=1; information=3; favorable=3
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=4287682.675123231 | result=$4.29 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: TRUMP / USDC; Top-10 marked value: $654,391,613.674; Reserve comparison: Top-10 marked value is 152.6x the token reserve; explanation: Trading reserves total $4.29 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=4967 | result=4,967 sells in 24h | detail=4,711 buys · 833 seller counts · $1.11 million volume | supporting=Recorded token buys: 4,711; Seller counts across pools: 833; 24h volume across returned pools: $1,105,432.07866; CoinGecko token-wide 24h volume: $1,323,796.0542; explanation: CoinGecko recorded 4,967 sells, 4,711 buys and $1.11 million in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=87.6249 | result=87.62% | detail=approximately 876.2 million tokens · approximately $654.39 million marked | supporting=Holder count: 694,295; Supply denominator: 999,998,683.498876 tokens (data.attributes.normalized_total_supply); Current token price: $0.746811095; Estimated top-10 token quantity: 876,247,846.4172065; Estimated top-10 marked value: $654,391,613.674; Returned token reserve: $4,287,682.67512; explanation: The 10 largest wallet groups hold approximately 876.2 million tokens, marked at approximately $654.39 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: GH7uSB...s3EoDE; Supply denominator: 999,998,683.498876 tokens (data.attributes.normalized_total_supply); Current token price: $0.746811095; Estimated token quantity: 0; Estimated marked value: $0; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $4.29 million in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### crow with knife (CAW)
- Address: `CAW777xcHVTQZ4CRwVQGB8CV1BVKPm5bNVxFJHWFKiH8`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **The issuer can create more tokens.**
- Generated summary: An active mint authority could create more tokens and reduce each token's share. CAW recorded 37 sales in the past 24 hours. Its 10 largest wallet groups hold 59.63% of its supply. Freeze authority is disabled.
- Generated interpretation: An active mint authority could create more tokens and reduce each token's share. The 10 largest wallet groups hold 59.63% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=1; unknown=1; information=3; favorable=2
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=11977.092596238566 | result=$11.98 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: CAW / SOL; Top-10 marked value: $43,476.9005323; Reserve comparison: Top-10 marked value is 3.6x the token reserve; explanation: Trading reserves total $11.98 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=37 | result=37 sells in 24h | detail=43 buys · 15 seller counts · $79.89 volume | supporting=Recorded token buys: 43; Seller counts across pools: 15; 24h volume across returned pools: $79.8921200154; CoinGecko token-wide 24h volume: $79.8921200154; explanation: CoinGecko recorded 37 sells, 43 buys and $79.89 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Mint authority** — Risk detected; Can someone create more tokens?; value=yes | result=Yes; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=59.6308 | result=59.63% | detail=approximately 10.9 trillion tokens · approximately $43.48 thousand marked | supporting=Holder count: 793; Supply denominator: 18,209,097,800,646.1 tokens (data.attributes.normalized_total_supply); Current token price: $0.000000004004050178; Estimated top-10 token quantity: 10,858,230,691,307.676; Estimated top-10 marked value: $43,476.9005323; Returned token reserve: $11,977.0925962; explanation: The 10 largest wallet groups hold approximately 10.9 trillion tokens, marked at approximately $43.48 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: 4ijqGF...3VfKZK; Supply denominator: 18,209,097,800,646.1 tokens (data.attributes.normalized_total_supply); Current token price: $0.000000004004050178; Estimated token quantity: 0; Estimated marked value: $0; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Find out who can create additional tokens and whether new issuance is controlled.
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $11.98 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Coinbase Wrapped BTC (cbBTC)
- Address: `cbbtcf3aa214zXHbiAZQwf4122FBYbraNdFqgw4iMij`
- Selection bucket: wrapped-tokens
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: CBBTC recorded 32,406 sales in the past 24 hours. Its 10 largest wallet groups hold 57.55% of its supply. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 57.55% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=4; information=3; favorable=0
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=8204857.409417202 | result=$8.20 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: cbBTC / USDC; Top-10 marked value: $96,511,339.5967; Reserve comparison: Top-10 marked value is 11.8x the token reserve; explanation: Trading reserves total $8.20 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=32406 | result=32,406 sells in 24h | detail=34,957 buys · 6,090 seller counts · $16.71 million volume | supporting=Recorded token buys: 34,957; Seller counts across pools: 6,090; 24h volume across returned pools: $16,707,919.0316; CoinGecko token-wide 24h volume: $33,072,718.3959; explanation: CoinGecko recorded 32,406 sells, 34,957 buys and $16.71 million in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=57.5479 | result=57.55% | detail=approximately 2.0 thousand tokens · approximately $96.51 million marked | supporting=Holder count: 87,620; Supply denominator: 3,519.23852912 tokens (data.attributes.normalized_total_supply); Current token price: $47,654.0877046; Estimated top-10 token quantity: 2,025.2478695; Estimated top-10 marked value: $96,511,339.5967; Returned token reserve: $8,204,857.40942; explanation: The 10 largest wallet groups hold approximately 2.0 thousand tokens, marked at approximately $96.51 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $8.20 million in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### Wrapped Ethereum (Sollet) (ETH)
- Address: `2FPyTwcZLUg1MDrwsyoP4D6s1tM7hAkHYRjkNb5w6Pxk`
- Selection bucket: wrapped-tokens
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **99.88% of supply in the top 10 wallet groups; the issuer can create more tokens.**
- Generated summary: The 10 largest wallet groups hold approximately 482.9 thousand tokens, marked at approximately $52.34 million at the current price. A large sale could push the price down. An active mint authority could create more tokens and reduce each token's share. ETH recorded 1,870 sales in the past 24 hours. Its 10 largest wallet groups hold 99.88% of its supply.
- Generated interpretation: An active mint authority could create more tokens and reduce each token's share. The 10 largest wallet groups hold approximately 482.9 thousand tokens, marked at approximately $52.34 million at the current price. A large sale could push the price down. The 10 largest wallet groups hold 99.88% of the supply. That shows concentration, not intent.
- Counts: concern=2; unknown=1; information=2; favorable=2
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=146957.69182653705 | result=$146.96 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: RAY / ETH; Top-10 marked value: $52,341,568.0885; Reserve comparison: Top-10 marked value is 356.2x the token reserve; explanation: Trading reserves total $146.96 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=1870 | result=1,870 sells in 24h | detail=802 buys · 126 seller counts · $5.83 thousand volume | supporting=Recorded token buys: 802; Seller counts across pools: 126; 24h volume across returned pools: $5,829.35244944; CoinGecko token-wide 24h volume: $6,207.29305658; explanation: CoinGecko recorded 1,870 sells, 802 buys and $5.83 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected; Do a few wallets control a large share?; value=99.8774 | result=99.88% | detail=approximately 482.9 thousand tokens · approximately $52.34 million marked | supporting=Holder count: 13,594; Supply denominator: 483,499.562585 tokens (data.attributes.normalized_total_supply); Current token price: $108.388552289; Estimated top-10 token quantity: 482,906.79212127; Estimated top-10 marked value: $52,341,568.0885; Returned token reserve: $146,957.691827; explanation: The 10 largest wallet groups hold approximately 482.9 thousand tokens, marked at approximately $52.34 million at the current price. A large sale could push the price down.
  - **Mint authority** — Risk detected; Can someone create more tokens?; value=yes | result=Yes; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: 7kJKF7...QY8kFp; Supply denominator: 483,499.562585 tokens (data.attributes.normalized_total_supply); Current token price: $108.388552289; Estimated token quantity: 0; Estimated marked value: $0; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Find out who can create additional tokens and whether new issuance is controlled.
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $146.96 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### OKX Wrapped BTC (xBTC)
- Address: `CtzPWv73Sn1dMGVU3ZtLv9yWSyUAanBni19YWDaznnkn`
- Selection bucket: wrapped-tokens
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: XBTC recorded 109 sales in the past 24 hours. Its 10 largest wallet groups hold 89.90% of its supply. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 89.90% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=4; information=3; favorable=0
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=211356.35585607222 | result=$211.36 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: xBTC / cbBTC; Top-10 marked value: $12,059,689.7293; Reserve comparison: Top-10 marked value is 57.1x the token reserve; explanation: Trading reserves total $211.36 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=109 | result=109 sells in 24h | detail=136 buys · 31 seller counts · $43.60 thousand volume | supporting=Recorded token buys: 136; Seller counts across pools: 31; 24h volume across returned pools: $43,600.3071866; CoinGecko token-wide 24h volume: $55,403.9449548; explanation: CoinGecko recorded 109 sells, 136 buys and $43.60 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=89.9006 | result=89.90% | detail=approximately 254.07 tokens · approximately $12.06 million marked | supporting=Holder count: 4,340; Supply denominator: 282.61735946 tokens (data.attributes.normalized_total_supply); Current token price: $47,465.1338408; Estimated top-10 token quantity: 254.07470186; Estimated top-10 marked value: $12,059,689.7293; Returned token reserve: $211,356.355856; explanation: The 10 largest wallet groups hold approximately 254.07 tokens, marked at approximately $12.06 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $211.36 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### Magic USDC Generator (MUG)
- Address: `GjYWU3CfPKzURV4B8vGMdpGkNd5PKiwARYizJjeLc3LF`
- Selection bucket: token-2022
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: MUG recorded 2 sales in the past 24 hours. Its 10 largest wallet groups hold 68.73% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 68.73% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=1; information=3; favorable=3
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=1088.0945513597264 | result=$1.09 thousand | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: MUG / SOL; Top-10 marked value: $1,522.68318342; Reserve comparison: Top-10 marked value is 1.4x the token reserve; explanation: Trading reserves total $1.09 thousand across 1 returned pool. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=2 | result=2 sells in 24h | detail=0 buys · 2 seller counts · $2.14 volume | supporting=Recorded token buys: 0; Seller counts across pools: 2; 24h volume across returned pools: $2.1409380752; CoinGecko token-wide 24h volume: $2.1409380752; explanation: CoinGecko recorded 2 sells, 0 buys and $2.14 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=68.7337 | result=68.73% | detail=approximately 655.5 million tokens · approximately $1.52 thousand marked | supporting=Holder count: 3,024; Supply denominator: 953,707,084.464586 tokens (data.attributes.normalized_total_supply); Current token price: $0.000002322869543; Estimated top-10 token quantity: 655,518,166.3146352; Estimated top-10 marked value: $1,522.68318342; Returned token reserve: $1,088.09455136; explanation: The 10 largest wallet groups hold approximately 655.5 million tokens, marked at approximately $1.52 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: Cm1du9...yRVgV4; Supply denominator: 953,707,084.464586 tokens (data.attributes.normalized_total_supply); Current token price: $0.000002322869543; Estimated token quantity: 0; Estimated marked value: $0; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $1.09 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Jetcat (JETCAT)
- Address: `FotrwPuTNxP2Rx7DEWVcM3wVNaG1Fs3JV6nW5aYQ9AFF`
- Selection bucket: token-2022
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: Its 10 largest wallet groups hold 74.55% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 74.55% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=2; information=2; favorable=3
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=2720.737659867442 | result=$2.72 thousand | detail=0 returned pools · token-side reserve | supporting=Returned pools: 0; Pool used: Not reported; Top-10 marked value: Not available; Reserve comparison: Not available; explanation: Trading reserves total $2.72 thousand across 0 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=74.5547 | result=74.55% | detail=approximately 744.1 million tokens · marked value unavailable | supporting=Holder count: 2,384; Supply denominator: 998,064,606.505428 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 744,104,073.1863023; Estimated top-10 marked value: Not available; Returned token reserve: $2,720.73765987; explanation: The 10 largest wallet groups hold approximately 744.1 million tokens; the dollar value is unavailable because the current token price was not reported. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · marked value unavailable | supporting=Developer address: GWcvon...XC1FzE; Supply denominator: 998,064,606.505428 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated token quantity: 0; Estimated marked value: Not available; explanation: The identified address holds approximately 0 tokens; the dollar value is unavailable because the current token price was not reported. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $2.72 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Selling activity: CoinGecko did not provide enough pool activity to confirm recent sales.
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### tappycoin (tappy)
- Address: `3EH7ZAVLSHUWdWsmaLNqEsDwHJxz8eQDaJXPwgvSpump`
- Selection bucket: token-2022
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **95.46% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 931.6 million tokens, marked at approximately $2.55 thousand at the current price. A large sale could push the price down. TAPPY recorded 2 sales in the past 24 hours. Its 10 largest wallet groups hold 95.46% of its supply. Mint and freeze authorities are disabled.
- Generated interpretation: The 10 largest wallet groups hold approximately 931.6 million tokens, marked at approximately $2.55 thousand at the current price. A large sale could push the price down. The 10 largest wallet groups hold 95.46% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=1; unknown=1; information=2; favorable=3
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=2927.847019240759 | result=$2.93 thousand | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: tappy / SOL; Top-10 marked value: $2,545.24770336; Reserve comparison: Top-10 marked value is 0.9x the token reserve; explanation: Trading reserves total $2.93 thousand across 1 returned pool. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=2 | result=2 sells in 24h | detail=2 buys · 2 seller counts · $168.90 volume | supporting=Recorded token buys: 2; Seller counts across pools: 2; 24h volume across returned pools: $168.895287139; CoinGecko token-wide 24h volume: $168.895287139; explanation: CoinGecko recorded 2 sells, 2 buys and $168.90 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected; Do a few wallets control a large share?; value=95.4588 | result=95.46% | detail=approximately 931.6 million tokens · approximately $2.55 thousand marked | supporting=Holder count: 181; Supply denominator: 975,890,831.984587 tokens (data.attributes.normalized_total_supply); Current token price: $0.000002732202256; Estimated top-10 token quantity: 931,573,677.5225029; Estimated top-10 marked value: $2,545.24770336; Returned token reserve: $2,927.84701924; explanation: The 10 largest wallet groups hold approximately 931.6 million tokens, marked at approximately $2.55 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: FfxsMW...UjZk59; Supply denominator: 975,890,831.984587 tokens (data.attributes.normalized_total_supply); Current token price: $0.000002732202256; Estimated token quantity: 0; Estimated marked value: $0; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $2.93 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### AntMiner (ANT)
- Address: `7ypCq2CJ4fnbtS3z2B1W1UT2he5E3u7Md6Gy1ri7uGrQ`
- Selection bucket: token-2022
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: ANT recorded 59 sales in the past 24 hours. Its 10 largest wallet groups hold 38.41% of its supply. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 38.41% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=4; information=3; favorable=0
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=35171.07894035619 | result=$35.17 thousand | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: ANT / ZEC; Top-10 marked value: $166,930.098543; Reserve comparison: Top-10 marked value is 4.7x the token reserve; explanation: Trading reserves total $35.17 thousand across 1 returned pool. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=59 | result=59 sells in 24h | detail=55 buys · 33 seller counts · $10.86 thousand volume | supporting=Recorded token buys: 55; Seller counts across pools: 33; 24h volume across returned pools: $10,862.8386467; CoinGecko token-wide 24h volume: $10,862.8386467; explanation: CoinGecko recorded 59 sells, 55 buys and $10.86 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=38.408 | result=38.41% | detail=approximately 349.9 million tokens · approximately $166.93 thousand marked | supporting=Holder count: 884; Supply denominator: 910,974,038.327378 tokens (data.attributes.normalized_total_supply); Current token price: $0.0004770972975; Estimated top-10 token quantity: 349,886,908.6407794; Estimated top-10 marked value: $166,930.098543; Returned token reserve: $35,171.0789404; explanation: The 10 largest wallet groups hold approximately 349.9 million tokens, marked at approximately $166.93 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $35.17 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### PayPal USD (PYUSD)
- Address: `2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo`
- Selection bucket: solana-ecosystem
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: PYUSD recorded 1,285 sales in the past 24 hours. Its 10 largest wallet groups hold 83.45% of its supply. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 83.45% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=4; information=3; favorable=0
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=15107162.140027553 | result=$15.11 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: PYUSD / USDC; Top-10 marked value: $572,678,173.666; Reserve comparison: Top-10 marked value is 37.9x the token reserve; explanation: Trading reserves total $15.11 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=1285 | result=1,285 sells in 24h | detail=511 buys · 395 seller counts · $3.33 million volume | supporting=Recorded token buys: 511; Seller counts across pools: 395; 24h volume across returned pools: $3,332,635.58453; CoinGecko token-wide 24h volume: $7,051,567.49334; explanation: CoinGecko recorded 1,285 sells, 511 buys and $3.33 million in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=83.4498 | result=83.45% | detail=approximately 571.3 million tokens · approximately $572.68 million marked | supporting=Holder count: 59,320; Supply denominator: 684,579,857.029331 tokens (data.attributes.normalized_total_supply); Current token price: $1.0024465251; Estimated top-10 token quantity: 571,280,521.5312626; Estimated top-10 marked value: $572,678,173.666; Returned token reserve: $15,107,162.14; explanation: The 10 largest wallet groups hold approximately 571.3 million tokens, marked at approximately $572.68 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $15.11 million in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### SPX6900 (Wormhole) (SPX)
- Address: `J3NKxxXZcnNiMjKw9hYb2K4LUxgwB6t1FtPtQVsv3KFr`
- Selection bucket: solana-ecosystem
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **The issuer can create more tokens.**
- Generated summary: An active mint authority could create more tokens and reduce each token's share. SPX recorded 2,053 sales in the past 24 hours. Its 10 largest wallet groups hold 17.06% of its supply. Freeze authority is disabled.
- Generated interpretation: An active mint authority could create more tokens and reduce each token's share. The 10 largest wallet groups hold 17.06% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=1; unknown=2; information=3; favorable=1
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=2092953.238156137 | result=$2.09 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: SPX / SOL; Top-10 marked value: $3,140,199.72104; Reserve comparison: Top-10 marked value is 1.5x the token reserve; explanation: Trading reserves total $2.09 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=2053 | result=2,053 sells in 24h | detail=2,614 buys · 254 seller counts · $205.58 thousand volume | supporting=Recorded token buys: 2,614; Seller counts across pools: 254; 24h volume across returned pools: $205,583.956873; CoinGecko token-wide 24h volume: $219,081.869383; explanation: CoinGecko recorded 2,053 sells, 2,614 buys and $205.58 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Mint authority** — Risk detected; Can someone create more tokens?; value=yes | result=Yes; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=17.0629 | result=17.06% | detail=approximately 13.2 million tokens · approximately $3.14 million marked | supporting=Holder count: 78,206; Supply denominator: 77,266,837.0194236 tokens (data.attributes.normalized_total_supply); Current token price: $0.2381832905; Estimated top-10 token quantity: 13,183,963.13378723; Estimated top-10 marked value: $3,140,199.72104; Returned token reserve: $2,092,953.23816; explanation: The 10 largest wallet groups hold approximately 13.2 million tokens, marked at approximately $3.14 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Find out who can create additional tokens and whether new issuance is controlled.
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $2.09 million in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.

### OpenUSD (OUSD)
- Address: `ousd2mJsPEckLHcSCDxyKD7NDGARZcfLbDZkKiatYHB`
- Selection bucket: solana-ecosystem
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: OUSD recorded 7 sales in the past 24 hours. Its 10 largest wallet groups hold 69.29% of its supply. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 69.29% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=4; information=3; favorable=0
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=7707962.263095983 | result=$7.71 million | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: OUSD / USDC; Top-10 marked value: $144,754,363.248; Reserve comparison: Top-10 marked value is 18.8x the token reserve; explanation: Trading reserves total $7.71 million across 1 returned pool. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=7 | result=7 sells in 24h | detail=13 buys · 6 seller counts · $4.31 thousand volume | supporting=Recorded token buys: 13; Seller counts across pools: 6; 24h volume across returned pools: $4,308.03032528; CoinGecko token-wide 24h volume: $4,308.03032528; explanation: CoinGecko recorded 7 sells, 13 buys and $4.31 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=69.2874 | result=69.29% | detail=approximately 144.9 million tokens · approximately $144.75 million marked | supporting=Holder count: 20,870; Supply denominator: 209,104,079.256219 tokens (data.attributes.normalized_total_supply); Current token price: $0.999113652; Estimated top-10 token quantity: 144,882,779.81057352; Estimated top-10 marked value: $144,754,363.248; Returned token reserve: $7,707,962.2631; explanation: The 10 largest wallet groups hold approximately 144.9 million tokens, marked at approximately $144.75 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $7.71 million in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### SolvBTC (SolvBTC)
- Address: `SoLvHDFVstC74Jr9eNLTDoG4goSUsn1RENmjNtFKZvW`
- Selection bucket: solana-ecosystem
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **99.99% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 4.82 tokens; the dollar value is unavailable because the current token price was not reported. A large sale could push the price down. Its 10 largest wallet groups hold 99.99% of its supply. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 4.82 tokens; the dollar value is unavailable because the current token price was not reported. A large sale could push the price down. The 10 largest wallet groups hold 99.99% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=1; unknown=5; information=1; favorable=0
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=2700.8921844172255 | result=$2.70 thousand | detail=0 returned pools · token-side reserve | supporting=Returned pools: 0; Pool used: Not reported; Top-10 marked value: Not available; Reserve comparison: Not available; explanation: Trading reserves total $2.70 thousand across 0 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected; Do a few wallets control a large share?; value=99.9854 | result=99.99% | detail=approximately 4.82 tokens · marked value unavailable | supporting=Holder count: 39; Supply denominator: 4.82284019 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 4.82213606; Estimated top-10 marked value: Not available; Returned token reserve: $2,700.89218442; explanation: The 10 largest wallet groups hold approximately 4.82 tokens; the dollar value is unavailable because the current token price was not reported. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $2.70 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Selling activity: CoinGecko did not provide enough pool activity to confirm recent sales.
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### Grass (GRASS)
- Address: `Grass7B4RdKfBCjTKgSqnXkqjwiGvQyFbuSCUJr3XXjs`
- Selection bucket: solana-ecosystem
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **The issuer can create more tokens.**
- Generated summary: An active mint authority could create more tokens and reduce each token's share. GRASS recorded 4,313 sales in the past 24 hours. Its 10 largest wallet groups hold 50.13% of its supply. Freeze authority is disabled.
- Generated interpretation: An active mint authority could create more tokens and reduce each token's share. The 10 largest wallet groups hold 50.13% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=1; unknown=1; information=3; favorable=2
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=233075.11021755557 | result=$233.08 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: GRASS / SOL; Top-10 marked value: $167,783,327.73; Reserve comparison: Top-10 marked value is 719.9x the token reserve; explanation: Trading reserves total $233.08 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=4313 | result=4,313 sells in 24h | detail=4,147 buys · 155 seller counts · $220.29 thousand volume | supporting=Recorded token buys: 4,147; Seller counts across pools: 155; 24h volume across returned pools: $220,292.774072; CoinGecko token-wide 24h volume: $241,990.276368; explanation: CoinGecko recorded 4,313 sells, 4,147 buys and $220.29 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Mint authority** — Risk detected; Can someone create more tokens?; value=yes | result=Yes; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=50.1345 | result=50.13% | detail=approximately 501.3 million tokens · approximately $167.78 million marked | supporting=Holder count: 318,267; Supply denominator: 999,992,305.641258 tokens (data.attributes.normalized_total_supply); Current token price: $0.3346689779; Estimated top-10 token quantity: 501,341,142.4717165; Estimated top-10 marked value: $167,783,327.73; Returned token reserve: $233,075.110218; explanation: The 10 largest wallet groups hold approximately 501.3 million tokens, marked at approximately $167.78 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: 7peJtg...fnEUZ7; Supply denominator: 999,992,305.641258 tokens (data.attributes.normalized_total_supply); Current token price: $0.3346689779; Estimated token quantity: 0; Estimated marked value: $0; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Find out who can create additional tokens and whether new issuance is controlled.
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $233.08 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Clippy PFP Cult (CLIPPY)
- Address: `7eMJmn1bYWSQEwxAX7CyngBzGNGu1cT582asKxxRpump`
- Selection bucket: random_inventory
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: CLIPPY recorded 1 sales in the past 24 hours. Its 10 largest wallet groups hold 72.70% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 72.70% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=1; information=3; favorable=3
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=40662.54094598719 | result=$40.66 thousand | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: CLIPPY / SOL; Top-10 marked value: $12,091.8679618; Reserve comparison: Top-10 marked value is 0.3x the token reserve; explanation: Trading reserves total $40.66 thousand across 1 returned pool. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=1 | result=1 sells in 24h | detail=1 buys · 1 seller counts · $2.70 volume | supporting=Recorded token buys: 1; Seller counts across pools: 1; 24h volume across returned pools: $2.6958460828; CoinGecko token-wide 24h volume: $2.6958460828; explanation: CoinGecko recorded 1 sells, 1 buys and $2.70 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=72.705 | result=72.70% | detail=approximately 726.8 million tokens · approximately $12.09 thousand marked | supporting=Holder count: 7,702; Supply denominator: 999,667,572.166476 tokens (data.attributes.normalized_total_supply); Current token price: $0.0000166369424; Estimated top-10 token quantity: 726,808,308.3436364; Estimated top-10 marked value: $12,091.8679618; Returned token reserve: $40,662.540946; explanation: The 10 largest wallet groups hold approximately 726.8 million tokens, marked at approximately $12.09 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: 6hQ1yf...REctK2; Supply denominator: 999,667,572.166476 tokens (data.attributes.normalized_total_supply); Current token price: $0.0000166369424; Estimated token quantity: 0; Estimated marked value: $0; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $40.66 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### ShadowOS (SOS)
- Address: `E514tLEAdmGFkxwnTA2WMxpMTpqmXASqgRRsrGwCpump`
- Selection bucket: random_inventory
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **93.68% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 936.3 million tokens, marked at approximately $1.53 thousand at the current price. A large sale could push the price down. SOS recorded 0 sales in the past 24 hours. Its 10 largest wallet groups hold 93.68% of its supply. Mint and freeze authorities are disabled.
- Generated interpretation: The 10 largest wallet groups hold approximately 936.3 million tokens, marked at approximately $1.53 thousand at the current price. A large sale could push the price down. The 10 largest wallet groups hold 93.68% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=1; unknown=1; information=2; favorable=3
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=1337.755559476421 | result=$1.34 thousand | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: SOS / SOL; Top-10 marked value: $1,528.1867241; Reserve comparison: Top-10 marked value is 1.1x the token reserve; explanation: Trading reserves total $1.34 thousand across 1 returned pool. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=0 | result=0 sells in 24h | detail=0 buys · 0 seller counts · $0.00 volume | supporting=Recorded token buys: 0; Seller counts across pools: 0; 24h volume across returned pools: $0; CoinGecko token-wide 24h volume: $0; explanation: CoinGecko recorded 0 sells, 0 buys and $0.00 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected; Do a few wallets control a large share?; value=93.6754 | result=93.68% | detail=approximately 936.3 million tokens · approximately $1.53 thousand marked | supporting=Holder count: 298; Supply denominator: 999,519,320.53475 tokens (data.attributes.normalized_total_supply); Current token price: $0.00000163214851; Estimated top-10 token quantity: 936,303,721.5882092; Estimated top-10 marked value: $1,528.1867241; Returned token reserve: $1,337.75555948; explanation: The 10 largest wallet groups hold approximately 936.3 million tokens, marked at approximately $1.53 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: 4kxhjn...gW2yNK; Supply denominator: 999,519,320.53475 tokens (data.attributes.normalized_total_supply); Current token price: $0.00000163214851; Estimated token quantity: 0; Estimated marked value: $0; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $1.34 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Doge Head Coin (DHC)
- Address: `DCHLn5uLCDjPcmyxqeV3EFA1hAT518RR3u7gQe8iUiYQ`
- Selection bucket: random_inventory
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **99.84% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 9.9 million tokens, marked at approximately $11.41 million at the current price. A large sale could push the price down. DHC recorded 16 sales in the past 24 hours. Its 10 largest wallet groups hold 99.84% of its supply. Mint and freeze authorities are disabled.
- Generated interpretation: The 10 largest wallet groups hold approximately 9.9 million tokens, marked at approximately $11.41 million at the current price. A large sale could push the price down. The 10 largest wallet groups hold 99.84% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=1; unknown=1; information=2; favorable=3
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=201901.94255591725 | result=$201.90 thousand | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: DHC / SOL; Top-10 marked value: $11,413,813.3717; Reserve comparison: Top-10 marked value is 56.5x the token reserve; explanation: Trading reserves total $201.90 thousand across 1 returned pool. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=16 | result=16 sells in 24h | detail=5 buys · 15 seller counts · $2.38 thousand volume | supporting=Recorded token buys: 5; Seller counts across pools: 15; 24h volume across returned pools: $2,380.01224806; CoinGecko token-wide 24h volume: $2,380.01224806; explanation: CoinGecko recorded 16 sells, 5 buys and $2.38 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected; Do a few wallets control a large share?; value=99.8353 | result=99.84% | detail=approximately 9.9 million tokens · approximately $11.41 million marked | supporting=Holder count: 1,267; Supply denominator: 9,872,020.93962013 tokens (data.attributes.normalized_total_supply); Current token price: $1.1580853611; Estimated top-10 token quantity: 9,855,761.72113258; Estimated top-10 marked value: $11,413,813.3717; Returned token reserve: $201,901.942556; explanation: The 10 largest wallet groups hold approximately 9.9 million tokens, marked at approximately $11.41 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: BNtJs2...XwfKF5; Supply denominator: 9,872,020.93962013 tokens (data.attributes.normalized_total_supply); Current token price: $1.1580853611; Estimated token quantity: 0; Estimated marked value: $0; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $201.90 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### I MADE IT UP (SOURCE)
- Address: `aPig1huDbdDTR9HmJBSHK5jiHrG3o2ZThdG4xPDpump`
- Selection bucket: random_inventory
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: SOURCE recorded 0 sales in the past 24 hours. Its 10 largest wallet groups hold 56.74% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 56.74% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=1; information=3; favorable=3
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=8149.533503714324 | result=$8.15 thousand | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: SOURCE / SOL; Top-10 marked value: $8,903.01292889; Reserve comparison: Top-10 marked value is 1.1x the token reserve; explanation: Trading reserves total $8.15 thousand across 1 returned pool. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=0 | result=0 sells in 24h | detail=1 buys · 0 seller counts · $16.94 volume | supporting=Recorded token buys: 1; Seller counts across pools: 0; 24h volume across returned pools: $16.9359673174; CoinGecko token-wide 24h volume: $16.9359673174; explanation: CoinGecko recorded 0 sells, 1 buys and $16.94 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=56.744 | result=56.74% | detail=approximately 567.0 million tokens · approximately $8.90 thousand marked | supporting=Holder count: 1,494; Supply denominator: 999,174,299.645558 tokens (data.attributes.normalized_total_supply); Current token price: $0.00001570275311; Estimated top-10 token quantity: 566,971,464.5908754; Estimated top-10 marked value: $8,903.01292889; Returned token reserve: $8,149.53350371; explanation: The 10 largest wallet groups hold approximately 567.0 million tokens, marked at approximately $8.90 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: 3f4jS2...d2gsAu; Supply denominator: 999,174,299.645558 tokens (data.attributes.normalized_total_supply); Current token price: $0.00001570275311; Estimated token quantity: 0; Estimated marked value: $0; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $8.15 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### paws at you (paws)
- Address: `Fp4JkqEcKYKBKhb9iMu9NSDeo71HWgq2q9QtXaaKpump`
- Selection bucket: random_inventory
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: PAWS recorded 367 sales in the past 24 hours. Its 10 largest wallet groups hold 35.89% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 35.89% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=1; information=3; favorable=3
- Findings:
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=21345.123366055315 | result=$21.35 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: paws / SOL; Top-10 marked value: $58,169.6380224; Reserve comparison: Top-10 marked value is 2.7x the token reserve; explanation: Trading reserves total $21.35 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=367 | result=367 sells in 24h | detail=503 buys · 274 seller counts · $25.86 thousand volume | supporting=Recorded token buys: 503; Seller counts across pools: 274; 24h volume across returned pools: $25,862.4988524; CoinGecko token-wide 24h volume: $25,862.4988524; explanation: CoinGecko recorded 367 sells, 503 buys and $25.86 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=35.8863 | result=35.89% | detail=approximately 344.1 million tokens · approximately $58.17 thousand marked | supporting=Holder count: 2,379; Supply denominator: 958,750,776.430704 tokens (data.attributes.normalized_total_supply); Current token price: $0.0001690682079; Estimated top-10 token quantity: 344,060,179.88225174; Estimated top-10 marked value: $58,169.6380224; Returned token reserve: $21,345.1233661; explanation: The 10 largest wallet groups hold approximately 344.1 million tokens, marked at approximately $58.17 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: 4euyaq...pNndfU; Supply denominator: 958,750,776.430704 tokens (data.attributes.normalized_total_supply); Current token price: $0.0001690682079; Estimated token quantity: 0; Estimated marked value: $0; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $21.35 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

## Unexpected or potentially misleading results

- No rule-audit observations were generated by the automated checks.

## Generalization assessment

The report handler uses the returned fields and does not branch on token name, symbol, logo or address for financial findings. The curated educational note remains a separate exact-address presentation rule. The fresh sample tests the revised numeric screening policy against previously unseen addresses; a triggered indicator remains a reason to investigate, not evidence that a token is fraudulent or unsafe.

The strongest supported conclusions remain: active authorities are clearly surfaced as concerns; positive selling-restriction values are surfaced as concerns; missing data remains Not verified; reserves, holder concentration and recorded selling activity are presented as context and not as proof of safety or sellability. Historical sales are not treated as proof of future sellability, and estimated values are not presented as executable proceeds.

## Remaining limitations

- CoinGecko coverage and fields change over time; this is a dated validation snapshot.
- A reported reserve is not a guaranteed withdrawal amount, executable quote or complete market-depth model.
- Holder groups may include exchanges, pools, burn addresses or related wallets; percentages do not identify independent people or intent.
- Developer holdings cover only the developer-linked address CoinGecko identifies.
- Unknown honeypot/selling-restriction values remain unknown; no confirmed honeypot was inferred from missing data.
- This validation does not verify liquidity locks, complete creator history, impersonation, endorsement, future price movement or future sellability.

## Validation conclusion

The fresh sample did not contradict the centralized screening rules or reveal token-name-specific financial classifications or credential/data leakage. This supports generalization of the tested rules, but not a claim of safety, fraud prediction or complete market coverage. No overall safety score or token-specific exception is justified.
