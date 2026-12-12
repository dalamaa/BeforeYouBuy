# BeforeYouBuy — Final independent validation

**Validation run:** 2026-12-12T09:21:00.603Z
**Application commit under test:** 07b07bcb3ed3dd7e6d8e9eda2b7f76089d67a3e5
**Data source:** CoinGecko Analyst API through the existing server-side report handler; credentials were loaded from `.env` and are not included here.

## Decision before testing

This validation evaluates the revised release without demo-address financial exceptions. The screening rules were fixed before testing: CoinGecko-reported active mint/freeze authority is a concern; a positive CoinGecko selling-restriction indicator is a heightened concern; missing values are Not verified; reported reserves below $10000 are concerns and below $1000 heightened; fewer than 100 reported holders are concerns and fewer than 10 heightened; top-10 concentration above 50% is a concern and above 80% heightened; developer-linked holdings at or above 10% are concerns and at or above 25% heightened. These are transparent screening heuristics, not externally validated fraud standards and do not establish safety.

The discovery sample immediately before this revalidation found seven general interpretation gaps under the former no-threshold baseline, including Coca-Cola's $0.93 reserve / two-holder result and other one-to-six-holder results. The underlying rules were corrected centrally; no token-specific exception was added. This fresh sample tests the revised rules.

## Selection method

CoinGecko's active coins/list?include_platform=true inventory returned **20893** listed assets, of which **6896** had a Solana platform address after excluding the five curated demo addresses. I reused the 30-address deterministic sample dated 2026-12-12-revalidation, then selected **10** additional previously unseen addresses using a second deterministic seed dated 2026-12-12-additional-10, excluding all demos and reused addresses. Both samples were drawn from CoinGecko market-category intersections for stablecoins, Solana meme coins, wrapped tokens, Token-2022 and the Solana ecosystem, plus a random full-inventory bucket. No token was removed because its result was inconvenient; every selected address is listed below with its outcome. Category membership describes the selection pool, not a claim about token safety.

Reused independent sample outcome: **30/30** generated reports; **0/30** requests did not produce a report. Additional unseen sample outcome: **10/10** generated reports; **0/10** requests did not produce a report. Failed requests remain recorded and were not treated as safe.

## Five curated demo tokens

### Coca-Cola (Coca-Cola)
- Address: `zSeMJ35cs64gxDJ8L1BUUYxqMyVUWQcsDtnFmPWpump`
- Selection bucket: curated_demo
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **100% of supply in the top 10 wallet groups; $0.93 in reported reserves.**
- Generated summary: CoinGecko reports only 2 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. CoinGecko reports $0.93 in token-side reserves across 1 returned pool. That is below $10,000 screening level and below the $1,000 heightened level; an actual quote is still needed. COCA-COLA recorded 147 sales in the past 24 hours. Mint and freeze authorities are disabled.
- Generated interpretation: CoinGecko reports only 2 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. CoinGecko reports $0.93 in token-side reserves across 1 returned pool. That is below $10,000 screening level and below the $1,000 heightened level; an actual quote is still needed. Selling restrictions are not verified.
- Counts: concern=2; unknown=1; information=1; favorable=3
- Findings:
  - **Liquidity / reserves** — Risk detected (heightened); Is there money available for trading?; value=0.934426953652359 | result=$0.93 | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: Coca-Cola / SOL; Top-10 marked value: $1.0422474624; Reserve comparison: Top-10 marked value is 1.1x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: CoinGecko reports $0.93 in token-side reserves across 1 returned pool. That is below $10,000 screening level and below the $1,000 heightened level; an actual quote is still needed.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=147 | result=147 sells in 24h | detail=152 buys · 18 seller counts · $364.93 volume | supporting=Recorded token buys: 152; Seller counts across pools: 18; 24h volume across returned pools: $364.929213659; CoinGecko token-wide 24h volume: $364.929213659; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 147 sells, 152 buys and $364.93 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=100.0 | result=100% | detail=approximately 2.0 billion tokens · approximately $1.04 marked | supporting=Holder count: 2; Supply denominator: 2,000,000,000 tokens (data.attributes.normalized_total_supply); Current token price: $0.0000000005211237312; Estimated top-10 token quantity: 2,000,000,000; Estimated top-10 marked value: $1.0422474624; Returned token reserve: $0.934426953652; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 2 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: 6jgadv...V8cgBb; Supply denominator: 2,000,000,000 tokens (data.attributes.normalized_total_supply); Current token price: $0.0000000005211237312; Estimated token quantity: 0; Estimated marked value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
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
- Generated headline: **59.58% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 8.4 million tokens, marked at approximately $483.24 million at the current price. A large sale could push the price down. SOL recorded 261 sales in the past 24 hours. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 8.4 million tokens, marked at approximately $483.24 million at the current price. A large sale could push the price down. Selling restrictions are not verified.
- Counts: concern=1; unknown=2; information=2; favorable=2
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=15661791939.451359 | result=$15.66 billion | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: MONERO / SOL; Top-10 marked value: $483,241,666.424; Reserve comparison: Top-10 marked value is 0.0x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $15.66 billion across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=261 | result=261 sells in 24h | detail=713 buys · 24 seller counts · $17.66 million volume | supporting=Recorded token buys: 713; Seller counts across pools: 24; 24h volume across returned pools: $17,657,250.5923; CoinGecko token-wide 24h volume: $2,011,649,872.76; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 261 sells, 713 buys and $17.66 million in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (concern); Do a few wallets control a large share?; value=59.5819 | result=59.58% | detail=approximately 8.4 million tokens · approximately $483.24 million marked | supporting=Holder count: 3,923,816; Supply denominator: 14,035,631.8384231 tokens (data.attributes.normalized_total_supply); Current token price: $57.7853911135; Estimated top-10 token quantity: 8,362,696.12633741; Estimated top-10 marked value: $483,241,666.424; Returned token reserve: $15,661,791,939.5; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 8.4 million tokens, marked at approximately $483.24 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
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
- Generated summary: An active freeze authority could stop you from moving or selling these tokens. An active mint authority could create more tokens and reduce each token's share. USDC recorded 412 sales in the past 24 hours. Its 10 largest wallet groups hold 42.19% of its supply.
- Generated interpretation: An active freeze authority could stop you from moving or selling these tokens. An active mint authority could create more tokens and reduce each token's share. The 10 largest wallet groups hold 42.19% of the supply. That shows concentration, not intent.
- Counts: concern=2; unknown=2; information=3; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=296166564.44263446 | result=$296.17 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: MONERO / USDC; Top-10 marked value: $3,593,162,907.7; Reserve comparison: Top-10 marked value is 12.1x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $296.17 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=412 | result=412 sells in 24h | detail=753 buys · 14 seller counts · $10.58 million volume | supporting=Recorded token buys: 753; Seller counts across pools: 14; 24h volume across returned pools: $10,580,013.7417; CoinGecko token-wide 24h volume: $440,558,180.292; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 412 sells, 753 buys and $10.58 million in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Mint authority** — Risk detected (concern); Can someone create more tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=42.1896 | result=42.19% | detail=approximately 3.6 billion tokens · approximately $3.59 billion marked | supporting=Holder count: 9,681,272; Supply denominator: 8,497,414,770.8075 tokens (data.attributes.normalized_total_supply); Current token price: $1.0022698879; Estimated top-10 token quantity: 3,585,025,302.144601; Estimated top-10 marked value: $3,593,162,907.7; Returned token reserve: $296,166,564.443; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 3.6 billion tokens, marked at approximately $3.59 billion at the current price. A large sale could push the price down.
  - **Freeze authority** — Risk detected (concern); Can someone freeze my tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active freeze authority could stop you from moving or selling these tokens.
- Generated next steps:
  - Find out who controls the freeze authority and why they can freeze token accounts.
  - Find out who can create additional tokens and whether new issuance is controlled.
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $296.17 million in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.

### Bonk (Bonk)
- Address: `DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263`
- Selection bucket: curated_demo
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: BONK recorded 5,433 sales in the past 24 hours. Its 10 largest wallet groups hold 40.39% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 40.39% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=1; information=3; favorable=3
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=1300999.725175226 | result=$1.30 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: Bonk / SOL; Top-10 marked value: $67,365,246.7033; Reserve comparison: Top-10 marked value is 51.8x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $1.30 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=5433 | result=5,433 sells in 24h | detail=4,300 buys · 2,328 seller counts · $204.36 thousand volume | supporting=Recorded token buys: 4,300; Seller counts across pools: 2,328; 24h volume across returned pools: $204,363.459319; CoinGecko token-wide 24h volume: $236,313.121471; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 5,433 sells, 4,300 buys and $204.36 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=40.3856 | result=40.39% | detail=approximately 35.5 trillion tokens · approximately $67.37 million marked | supporting=Holder count: 1,015,291; Supply denominator: 87,994,253,719,639.8 tokens (data.attributes.normalized_total_supply); Current token price: $0.000001895636458; Estimated top-10 token quantity: 35,537,007,330,198.85; Estimated top-10 marked value: $67,365,246.7033; Returned token reserve: $1,300,999.72518; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 35.5 trillion tokens, marked at approximately $67.37 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: ERo5Ri...6DmDQG; Supply denominator: 87,994,253,719,639.8 tokens (data.attributes.normalized_total_supply); Current token price: $0.000001895636458; Estimated token quantity: 0; Estimated marked value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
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
- Generated headline: **100% of supply in the top 10 wallet groups; $1.32 thousand in reported reserves.**
- Generated summary: CoinGecko reports only 1 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. CoinGecko reports $1.32 thousand in token-side reserves across 1 returned pool. That is below $10,000 screening level; an actual quote is still needed. DJT recorded 21 sales in the past 24 hours. Mint and freeze authorities are disabled.
- Generated interpretation: CoinGecko reports only 1 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. CoinGecko reports $1.32 thousand in token-side reserves across 1 returned pool. That is below $10,000 screening level; an actual quote is still needed. Selling restrictions are not verified.
- Counts: concern=2; unknown=1; information=1; favorable=3
- Findings:
  - **Liquidity / reserves** — Risk detected (concern); Is there money available for trading?; value=1323.4618803111234 | result=$1.32 thousand | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: DJT / SOL; Top-10 marked value: $1,668.720061; Reserve comparison: Top-10 marked value is 1.3x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: CoinGecko reports $1.32 thousand in token-side reserves across 1 returned pool. That is below $10,000 screening level; an actual quote is still needed.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=21 | result=21 sells in 24h | detail=22 buys · 10 seller counts · $773.85 volume | supporting=Recorded token buys: 22; Seller counts across pools: 10; 24h volume across returned pools: $773.854969229; CoinGecko token-wide 24h volume: $773.854969229; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 21 sells, 22 buys and $773.85 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=100.0 | result=100% | detail=approximately 1.0 billion tokens · approximately $1.67 thousand marked | supporting=Holder count: 1; Supply denominator: 1,000,000,000 tokens (data.attributes.normalized_total_supply); Current token price: $0.000001668720061; Estimated top-10 token quantity: 1,000,000,000; Estimated top-10 marked value: $1,668.720061; Returned token reserve: $1,323.46188031; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 1 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: 2SssDA...fbE8GN; Supply denominator: 1,000,000,000 tokens (data.attributes.normalized_total_supply); Current token price: $0.000001668720061; Estimated token quantity: 0; Estimated marked value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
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
- Generated summary: CoinGecko reports only 24 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. Selling restrictions remain unverified.
- Generated interpretation: CoinGecko reports only 24 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. Selling restrictions are not verified.
- Counts: concern=1; unknown=6; information=0; favorable=0
- Findings:
  - **Liquidity / reserves** — Not verified; Is there money available for trading?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report trading reserves.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=99.9994 | result=100% | detail=approximately 30.3 million tokens · marked value unavailable | supporting=Holder count: 24; Supply denominator: 30,271,706.74 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 30,271,525.10975956; Estimated top-10 marked value: Not available; Returned token reserve: Not reported; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 24 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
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
- Generated headline: **80.03% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 108.5 million tokens, marked at approximately $108.63 million at the current price. A large sale could push the price down. CASH recorded 23,032 sales in the past 24 hours. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 108.5 million tokens, marked at approximately $108.63 million at the current price. A large sale could push the price down. Selling restrictions are not verified.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=686795.4115576003 | result=$686.80 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: CASH / USDC; Top-10 marked value: $108,628,017.098; Reserve comparison: Top-10 marked value is 158.2x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $686.80 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=23032 | result=23,032 sells in 24h | detail=14,826 buys · 8,989 seller counts · $3.46 million volume | supporting=Recorded token buys: 14,826; Seller counts across pools: 8,989; 24h volume across returned pools: $3,461,681.0391; CoinGecko token-wide 24h volume: $7,819,063.40786; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 23,032 sells, 14,826 buys and $3.46 million in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=80.0306 | result=80.03% | detail=approximately 108.5 million tokens · approximately $108.63 million marked | supporting=Holder count: 833,831; Supply denominator: 135,517,761.523227 tokens (data.attributes.normalized_total_supply); Current token price: $1.0015890311; Estimated top-10 token quantity: 108,455,677.65360773; Estimated top-10 marked value: $108,628,017.098; Returned token reserve: $686,795.411558; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 108.5 million tokens, marked at approximately $108.63 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $686.80 thousand in reported reserves; get an actual swap quote for your amount before committing money.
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
- Generated headline: **100% of supply in the top 10 wallet groups; $0.00 in reported reserves.**
- Generated summary: CoinGecko reports only 16 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. CoinGecko reports $0.00 in token-side reserves across 0 returned pools. That is below $10,000 screening level and below the $1,000 heightened level; an actual quote is still needed. Selling restrictions remain unverified.
- Generated interpretation: CoinGecko reports only 16 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. CoinGecko reports $0.00 in token-side reserves across 0 returned pools. That is below $10,000 screening level and below the $1,000 heightened level; an actual quote is still needed. Selling restrictions are not verified.
- Counts: concern=2; unknown=5; information=0; favorable=0
- Findings:
  - **Liquidity / reserves** — Risk detected (heightened); Is there money available for trading?; value=0 | result=$0.00 | detail=0 returned pools · token-side reserve | supporting=Returned pools: 0; Pool used: Not reported; Top-10 marked value: Not available; Reserve comparison: Not available; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: CoinGecko reports $0.00 in token-side reserves across 0 returned pools. That is below $10,000 screening level and below the $1,000 heightened level; an actual quote is still needed.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=99.9985 | result=100% | detail=approximately 1.5 thousand tokens · marked value unavailable | supporting=Holder count: 16; Supply denominator: 1,501.038311 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 1,501.01579543; Estimated top-10 marked value: Not available; Returned token reserve: $0; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 16 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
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
- Generated headline: **99.93% of supply in the top 10 wallet groups; $459.32 in reported reserves.**
- Generated summary: The 10 largest wallet groups hold approximately 349.8 thousand tokens, marked at approximately $346.99 thousand at the current price. A large sale could push the price down. CoinGecko reports $459.32 in token-side reserves across 2 returned pools. That is below $10,000 screening level and below the $1,000 heightened level; an actual quote is still needed. FRXUSD recorded 44 sales in the past 24 hours. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 349.8 thousand tokens, marked at approximately $346.99 thousand at the current price. A large sale could push the price down. CoinGecko reports $459.32 in token-side reserves across 2 returned pools. That is below $10,000 screening level and below the $1,000 heightened level; an actual quote is still needed. Selling restrictions are not verified.
- Counts: concern=2; unknown=4; information=1; favorable=0
- Findings:
  - **Liquidity / reserves** — Risk detected (heightened); Is there money available for trading?; value=459.3205025792432 | result=$459.32 | detail=2 returned pools · token-side reserve | supporting=Returned pools: 2; Pool used: frxUSD / USDC; Top-10 marked value: $346,988.719687; Reserve comparison: Top-10 marked value is 755.4x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: CoinGecko reports $459.32 in token-side reserves across 2 returned pools. That is below $10,000 screening level and below the $1,000 heightened level; an actual quote is still needed.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=44 | result=44 sells in 24h | detail=42 buys · 21 seller counts · $41.93 volume | supporting=Recorded token buys: 42; Seller counts across pools: 21; 24h volume across returned pools: $41.9285910253; CoinGecko token-wide 24h volume: $41.9285910253; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 44 sells, 42 buys and $41.93 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=99.9341 | result=99.93% | detail=approximately 349.8 thousand tokens · approximately $346.99 thousand marked | supporting=Holder count: 147; Supply denominator: 350,080.44335759 tokens (data.attributes.normalized_total_supply); Current token price: $0.9918221444; Estimated top-10 token quantity: 349,849.74034541; Estimated top-10 marked value: $346,988.719687; Returned token reserve: $459.320502579; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 349.8 thousand tokens, marked at approximately $346.99 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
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
- Generated summary: CoinGecko reports only 48 holders, with the 10 largest wallet groups holding 99.80% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. CADD recorded 0 sales in the past 24 hours. Selling restrictions remain unverified.
- Generated interpretation: CoinGecko reports only 48 holders, with the 10 largest wallet groups holding 99.80% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. Selling restrictions are not verified.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=55202.39948496172 | result=$55.20 thousand | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: CADD / USDC; Top-10 marked value: $58,390.8437078; Reserve comparison: Top-10 marked value is 1.1x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $55.20 thousand across 1 returned pool. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=0 | result=0 sells in 24h | detail=0 buys · 0 seller counts · $0.00 volume | supporting=Recorded token buys: 0; Seller counts across pools: 0; 24h volume across returned pools: $0; CoinGecko token-wide 24h volume: $0; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 0 sells, 0 buys and $0.00 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=99.7951 | result=99.80% | detail=approximately 82.8 thousand tokens · approximately $58.39 thousand marked | supporting=Holder count: 48; Supply denominator: 82,998.023043 tokens (data.attributes.normalized_total_supply); Current token price: $0.7049653721; Estimated top-10 token quantity: 82,827.96009378; Estimated top-10 marked value: $58,390.8437078; Returned token reserve: $55,202.399485; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 48 holders, with the 10 largest wallet groups holding 99.80% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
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

### Ponke (PONKE)
- Address: `5z3EqYQo9HiCEs3R84RCDMu2n7anpDMxRhdK8PSWmrRC`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **51.75% of supply in the top 10 wallet groups; the issuer can create more tokens.**
- Generated summary: An active mint authority could create more tokens and reduce each token's share. The 10 largest wallet groups hold approximately 287.5 million tokens, marked at approximately $4.05 million at the current price. A large sale could push the price down. PONKE recorded 6,779 sales in the past 24 hours. Freeze authority is disabled.
- Generated interpretation: An active mint authority could create more tokens and reduce each token's share. The 10 largest wallet groups hold approximately 287.5 million tokens, marked at approximately $4.05 million at the current price. A large sale could push the price down. Selling restrictions are not verified.
- Counts: concern=2; unknown=1; information=2; favorable=2
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=532088.5330009956 | result=$532.09 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: PONKE / SOL; Top-10 marked value: $4,045,599.61338; Reserve comparison: Top-10 marked value is 7.6x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $532.09 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=6779 | result=6,779 sells in 24h | detail=8,395 buys · 938 seller counts · $1.28 million volume | supporting=Recorded token buys: 8,395; Seller counts across pools: 938; 24h volume across returned pools: $1,283,184.11286; CoinGecko token-wide 24h volume: $1,284,702.29502; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 6,779 sells, 8,395 buys and $1.28 million in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (concern); Do a few wallets control a large share?; value=51.7472 | result=51.75% | detail=approximately 287.5 million tokens · approximately $4.05 million marked | supporting=Holder count: 68,097; Supply denominator: 555,531,735.541843 tokens (data.attributes.normalized_total_supply); Current token price: $0.01407301563; Estimated top-10 token quantity: 287,472,118.25430864; Estimated top-10 marked value: $4,045,599.61338; Returned token reserve: $532,088.533001; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 287.5 million tokens, marked at approximately $4.05 million at the current price. A large sale could push the price down.
  - **Mint authority** — Risk detected (concern); Can someone create more tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: Dpgnf4...XCYC8o; Supply denominator: 555,531,735.541843 tokens (data.attributes.normalized_total_supply); Current token price: $0.01407301563; Estimated token quantity: 0; Estimated marked value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Generated next steps:
  - Find out who can create additional tokens and whether new issuance is controlled.
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $532.09 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### MYRO (MYRO)
- Address: `Bm3dgkZrjH7eaz1GBH1R2ZHkp7nZUoPNJhjekoxepump`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **72.96% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 729.6 million tokens, marked at approximately $705.03 thousand at the current price. A large sale could push the price down. MYRO recorded 41 sales in the past 24 hours. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 729.6 million tokens, marked at approximately $705.03 thousand at the current price. A large sale could push the price down. Selling restrictions are not verified.
- Counts: concern=1; unknown=1; information=2; favorable=3
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=35374.53809497747 | result=$35.37 thousand | detail=2 returned pools · token-side reserve | supporting=Returned pools: 2; Pool used: MYRO / SOL; Top-10 marked value: $705,032.26598; Reserve comparison: Top-10 marked value is 19.9x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $35.37 thousand across 2 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=41 | result=41 sells in 24h | detail=47 buys · 24 seller counts · $8.84 thousand volume | supporting=Recorded token buys: 47; Seller counts across pools: 24; 24h volume across returned pools: $8,842.08083624; CoinGecko token-wide 24h volume: $8,842.08083624; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 41 sells, 47 buys and $8.84 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (concern); Do a few wallets control a large share?; value=72.9635 | result=72.96% | detail=approximately 729.6 million tokens · approximately $705.03 thousand marked | supporting=Holder count: 1,491; Supply denominator: 999,999,567.220317 tokens (data.attributes.normalized_total_supply); Current token price: $0.0009662811832; Estimated top-10 token quantity: 729,634,684.2287959; Estimated top-10 marked value: $705,032.26598; Returned token reserve: $35,374.538095; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 729.6 million tokens, marked at approximately $705.03 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: 61Q5M3...GbRdyp; Supply denominator: 999,999,567.220317 tokens (data.attributes.normalized_total_supply); Current token price: $0.0009662811832; Estimated token quantity: 0; Estimated marked value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $35.37 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Pudgy Penguins (PENGU)
- Address: `2zMMhcVQEXDtdE6vsFS7S7D5oUodfJHE8vd1gnBouauv`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: PENGU recorded 1,328 sales in the past 24 hours. Its 10 largest wallet groups hold 42.83% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 42.83% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=1; information=3; favorable=3
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=2192998.8569802074 | result=$2.19 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: PENGU / SOL; Top-10 marked value: $105,704,928.342; Reserve comparison: Top-10 marked value is 48.2x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $2.19 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=1328 | result=1,328 sells in 24h | detail=1,497 buys · 205 seller counts · $232.52 thousand volume | supporting=Recorded token buys: 1,497; Seller counts across pools: 205; 24h volume across returned pools: $232,523.3343; CoinGecko token-wide 24h volume: $455,211.415243; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 1,328 sells, 1,497 buys and $232.52 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=42.8347 | result=42.83% | detail=approximately 32.9 billion tokens · approximately $105.70 million marked | supporting=Holder count: 562,087; Supply denominator: 76,722,767,453.2293 tokens (data.attributes.normalized_total_supply); Current token price: $0.003216438462; Estimated top-10 token quantity: 32,863,967,270.288406; Estimated top-10 marked value: $105,704,928.342; Returned token reserve: $2,192,998.85698; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 32.9 billion tokens, marked at approximately $105.70 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: 3FmcW3...b8RVRo; Supply denominator: 76,722,767,453.2293 tokens (data.attributes.normalized_total_supply); Current token price: $0.003216438462; Estimated token quantity: 0; Estimated marked value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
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
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=519633.30271592975 | result=$519.63 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: aura / SOL; Top-10 marked value: $645,093.304966; Reserve comparison: Top-10 marked value is 1.2x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $519.63 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=103 | result=103 sells in 24h | detail=113 buys · 62 seller counts · $14.30 thousand volume | supporting=Recorded token buys: 113; Seller counts across pools: 62; 24h volume across returned pools: $14,302.0243337; CoinGecko token-wide 24h volume: $14,327.9007375; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 103 sells, 113 buys and $14.30 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=19.9088 | result=19.91% | detail=approximately 191.8 million tokens · approximately $645.09 thousand marked | supporting=Holder count: 37,401; Supply denominator: 963,239,998.577527 tokens (data.attributes.normalized_total_supply); Current token price: $0.003363898959; Estimated top-10 token quantity: 191,769,524.8368027; Estimated top-10 marked value: $645,093.304966; Returned token reserve: $519,633.302716; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 191.8 million tokens, marked at approximately $645.09 thousand at the current price. A large sale could push the price down.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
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
- Generated summary: MANIFEST recorded 386 sales in the past 24 hours. Its 10 largest wallet groups hold 19.88% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 19.88% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=1; information=4; favorable=2
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=90511.31334913887 | result=$90.51 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: MANIFEST / SOL; Top-10 marked value: $336,835.654969; Reserve comparison: Top-10 marked value is 3.7x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $90.51 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=386 | result=386 sells in 24h | detail=407 buys · 189 seller counts · $59.00 thousand volume | supporting=Recorded token buys: 407; Seller counts across pools: 189; 24h volume across returned pools: $58,999.1383243; CoinGecko token-wide 24h volume: $59,017.4260704; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 386 sells, 407 buys and $59.00 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=19.8819 | result=19.88% | detail=approximately 178.9 million tokens · approximately $336.84 thousand marked | supporting=Holder count: 35,063; Supply denominator: 899,990,860.788776 tokens (data.attributes.normalized_total_supply); Current token price: $0.001882444029; Estimated top-10 token quantity: 178,935,282.95116368; Estimated top-10 marked value: $336,835.654969; Returned token reserve: $90,511.3133491; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 178.9 million tokens, marked at approximately $336.84 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=1.0 | result=1% reported | detail=9.0 million tokens · $16.94 thousand marked | supporting=Developer address: 49tH7F...CrQjLk; Supply denominator: 899,990,860.788776 tokens (data.attributes.normalized_total_supply); Current token price: $0.001882444029; Estimated token quantity: 8,999,908.60788776; Estimated marked value: $16,941.8242205; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 9.0 million tokens, marked at approximately $16.94 thousand at the current price. This is below the 10% screening level, but other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $90.51 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Samoyed Coin (SAMO)
- Address: `7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: SAMO recorded 600 sales in the past 24 hours. Its 10 largest wallet groups hold 42.56% of its supply. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 42.56% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=2; information=3; favorable=2
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=81444.67100526326 | result=$81.44 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: SAMO / USDC; Top-10 marked value: $497,084.016242; Reserve comparison: Top-10 marked value is 6.1x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $81.44 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=600 | result=600 sells in 24h | detail=569 buys · 147 seller counts · $16.88 thousand volume | supporting=Recorded token buys: 569; Seller counts across pools: 147; 24h volume across returned pools: $16,875.1135518; CoinGecko token-wide 24h volume: $18,065.0192671; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 600 sells, 569 buys and $16.88 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=42.5634 | result=42.56% | detail=approximately 2.4 billion tokens · approximately $497.08 thousand marked | supporting=Holder count: 70,250; Supply denominator: 5,736,216,251.1771 tokens (data.attributes.normalized_total_supply); Current token price: $0.0002035954043; Estimated top-10 token quantity: 2,441,528,667.8535137; Estimated top-10 marked value: $497,084.016242; Returned token reserve: $81,444.6710053; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 2.4 billion tokens, marked at approximately $497.08 thousand at the current price. A large sale could push the price down.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $81.44 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.

### OFFICIAL TRUMP (TRUMP)
- Address: `6p6xgHyF7AeE6TZkSmFsko444wqoP15icUSqi2jfGiPN`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **87.62% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 876.2 million tokens, marked at approximately $653.08 million at the current price. A large sale could push the price down. TRUMP recorded 4,992 sales in the past 24 hours. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 876.2 million tokens, marked at approximately $653.08 million at the current price. A large sale could push the price down. Selling restrictions are not verified.
- Counts: concern=1; unknown=1; information=2; favorable=3
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=4284055.43886733 | result=$4.28 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: TRUMP / USDC; Top-10 marked value: $653,083,210.817; Reserve comparison: Top-10 marked value is 152.4x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $4.28 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=4992 | result=4,992 sells in 24h | detail=4,699 buys · 834 seller counts · $1.11 million volume | supporting=Recorded token buys: 4,699; Seller counts across pools: 834; 24h volume across returned pools: $1,112,793.47951; CoinGecko token-wide 24h volume: $1,330,869.84714; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 4,992 sells, 4,699 buys and $1.11 million in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=87.6249 | result=87.62% | detail=approximately 876.2 million tokens · approximately $653.08 million marked | supporting=Holder count: 694,295; Supply denominator: 999,998,683.498876 tokens (data.attributes.normalized_total_supply); Current token price: $0.7453179069; Estimated top-10 token quantity: 876,247,846.4172065; Estimated top-10 marked value: $653,083,210.817; Returned token reserve: $4,284,055.43887; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 876.2 million tokens, marked at approximately $653.08 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: GH7uSB...s3EoDE; Supply denominator: 999,998,683.498876 tokens (data.attributes.normalized_total_supply); Current token price: $0.7453179069; Estimated token quantity: 0; Estimated marked value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $4.28 million in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### crow with knife (CAW)
- Address: `CAW777xcHVTQZ4CRwVQGB8CV1BVKPm5bNVxFJHWFKiH8`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **59.63% of supply in the top 10 wallet groups; the issuer can create more tokens.**
- Generated summary: An active mint authority could create more tokens and reduce each token's share. The 10 largest wallet groups hold approximately 10.9 trillion tokens, marked at approximately $43.39 thousand at the current price. A large sale could push the price down. CAW recorded 38 sales in the past 24 hours. Freeze authority is disabled.
- Generated interpretation: An active mint authority could create more tokens and reduce each token's share. The 10 largest wallet groups hold approximately 10.9 trillion tokens, marked at approximately $43.39 thousand at the current price. A large sale could push the price down. Selling restrictions are not verified.
- Counts: concern=2; unknown=1; information=2; favorable=2
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=12009.135460834434 | result=$12.01 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: CAW / SOL; Top-10 marked value: $43,391.358848; Reserve comparison: Top-10 marked value is 3.6x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $12.01 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=38 | result=38 sells in 24h | detail=43 buys · 15 seller counts · $85.89 volume | supporting=Recorded token buys: 43; Seller counts across pools: 15; 24h volume across returned pools: $85.8863782069; CoinGecko token-wide 24h volume: $85.8863782069; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 38 sells, 43 buys and $85.89 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (concern); Do a few wallets control a large share?; value=59.6308 | result=59.63% | detail=approximately 10.9 trillion tokens · approximately $43.39 thousand marked | supporting=Holder count: 793; Supply denominator: 18,209,097,800,646.1 tokens (data.attributes.normalized_total_supply); Current token price: $0.000000003996172128; Estimated top-10 token quantity: 10,858,230,691,307.676; Estimated top-10 marked value: $43,391.358848; Returned token reserve: $12,009.1354608; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 10.9 trillion tokens, marked at approximately $43.39 thousand at the current price. A large sale could push the price down.
  - **Mint authority** — Risk detected (concern); Can someone create more tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: 4ijqGF...3VfKZK; Supply denominator: 18,209,097,800,646.1 tokens (data.attributes.normalized_total_supply); Current token price: $0.000000003996172128; Estimated token quantity: 0; Estimated marked value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Generated next steps:
  - Find out who can create additional tokens and whether new issuance is controlled.
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $12.01 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Coinbase Wrapped BTC (cbBTC)
- Address: `cbbtcf3aa214zXHbiAZQwf4122FBYbraNdFqgw4iMij`
- Selection bucket: wrapped-tokens
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **57.74% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 2.0 thousand tokens, marked at approximately $96.91 million at the current price. A large sale could push the price down. CBBTC recorded 32,523 sales in the past 24 hours. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 2.0 thousand tokens, marked at approximately $96.91 million at the current price. A large sale could push the price down. Selling restrictions are not verified.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=8155956.53780879 | result=$8.16 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: cbBTC / USDC; Top-10 marked value: $96,907,263.4604; Reserve comparison: Top-10 marked value is 11.9x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $8.16 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=32523 | result=32,523 sells in 24h | detail=35,247 buys · 6,115 seller counts · $16.56 million volume | supporting=Recorded token buys: 35,247; Seller counts across pools: 6,115; 24h volume across returned pools: $16,556,698.0768; CoinGecko token-wide 24h volume: $32,772,988.2527; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 32,523 sells, 35,247 buys and $16.56 million in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (concern); Do a few wallets control a large share?; value=57.745 | result=57.74% | detail=approximately 2.0 thousand tokens · approximately $96.91 million marked | supporting=Holder count: 87,621; Supply denominator: 3,519.23852912 tokens (data.attributes.normalized_total_supply); Current token price: $47,686.257591; Estimated top-10 token quantity: 2,032.18428864; Estimated top-10 marked value: $96,907,263.4604; Returned token reserve: $8,155,956.53781; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 2.0 thousand tokens, marked at approximately $96.91 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $8.16 million in reported reserves; get an actual swap quote for your amount before committing money.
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
- Generated summary: The 10 largest wallet groups hold approximately 482.9 thousand tokens, marked at approximately $52.34 million at the current price. A large sale could push the price down. An active mint authority could create more tokens and reduce each token's share. ETH recorded 1,868 sales in the past 24 hours. Freeze authority is disabled.
- Generated interpretation: The 10 largest wallet groups hold approximately 482.9 thousand tokens, marked at approximately $52.34 million at the current price. A large sale could push the price down. An active mint authority could create more tokens and reduce each token's share. Selling restrictions are not verified.
- Counts: concern=2; unknown=1; information=2; favorable=2
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=146955.9374230499 | result=$146.96 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: RAY / ETH; Top-10 marked value: $52,341,620.4943; Reserve comparison: Top-10 marked value is 356.2x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $146.96 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=1868 | result=1,868 sells in 24h | detail=712 buys · 116 seller counts · $5.70 thousand volume | supporting=Recorded token buys: 712; Seller counts across pools: 116; 24h volume across returned pools: $5,704.06363351; CoinGecko token-wide 24h volume: $6,134.84086768; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 1,868 sells, 712 buys and $5.70 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=99.8775 | result=99.88% | detail=approximately 482.9 thousand tokens · approximately $52.34 million marked | supporting=Holder count: 13,594; Supply denominator: 483,499.562585 tokens (data.attributes.normalized_total_supply); Current token price: $108.388552289; Estimated top-10 token quantity: 482,907.27562083; Estimated top-10 marked value: $52,341,620.4943; Returned token reserve: $146,955.937423; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 482.9 thousand tokens, marked at approximately $52.34 million at the current price. A large sale could push the price down.
  - **Mint authority** — Risk detected (concern); Can someone create more tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: 7kJKF7...QY8kFp; Supply denominator: 483,499.562585 tokens (data.attributes.normalized_total_supply); Current token price: $108.388552289; Estimated token quantity: 0; Estimated marked value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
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
- Generated headline: **89.90% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 254.07 tokens, marked at approximately $12.12 million at the current price. A large sale could push the price down. XBTC recorded 147 sales in the past 24 hours. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 254.07 tokens, marked at approximately $12.12 million at the current price. A large sale could push the price down. Selling restrictions are not verified.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=211552.19997097208 | result=$211.55 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: xBTC / USDG; Top-10 marked value: $12,117,147.4578; Reserve comparison: Top-10 marked value is 57.3x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $211.55 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=147 | result=147 sells in 24h | detail=170 buys · 36 seller counts · $50.59 thousand volume | supporting=Recorded token buys: 170; Seller counts across pools: 36; 24h volume across returned pools: $50,590.5597056; CoinGecko token-wide 24h volume: $69,877.6298697; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 147 sells, 170 buys and $50.59 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=89.9006 | result=89.90% | detail=approximately 254.07 tokens · approximately $12.12 million marked | supporting=Holder count: 4,340; Supply denominator: 282.61735946 tokens (data.attributes.normalized_total_supply); Current token price: $47,691.2788607; Estimated top-10 token quantity: 254.07470186; Estimated top-10 marked value: $12,117,147.4578; Returned token reserve: $211,552.199971; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 254.07 tokens, marked at approximately $12.12 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $211.55 thousand in reported reserves; get an actual swap quote for your amount before committing money.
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
- Generated headline: **68.73% of supply in the top 10 wallet groups; $1.09 thousand in reported reserves.**
- Generated summary: The 10 largest wallet groups hold approximately 655.5 million tokens, marked at approximately $1.52 thousand at the current price. A large sale could push the price down. CoinGecko reports $1.09 thousand in token-side reserves across 1 returned pool. That is below $10,000 screening level; an actual quote is still needed. MUG recorded 2 sales in the past 24 hours. Mint and freeze authorities are disabled.
- Generated interpretation: The 10 largest wallet groups hold approximately 655.5 million tokens, marked at approximately $1.52 thousand at the current price. A large sale could push the price down. CoinGecko reports $1.09 thousand in token-side reserves across 1 returned pool. That is below $10,000 screening level; an actual quote is still needed. Selling restrictions are not verified.
- Counts: concern=2; unknown=1; information=1; favorable=3
- Findings:
  - **Liquidity / reserves** — Risk detected (concern); Is there money available for trading?; value=1088.0945513597264 | result=$1.09 thousand | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: MUG / SOL; Top-10 marked value: $1,522.68318342; Reserve comparison: Top-10 marked value is 1.4x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: CoinGecko reports $1.09 thousand in token-side reserves across 1 returned pool. That is below $10,000 screening level; an actual quote is still needed.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=2 | result=2 sells in 24h | detail=0 buys · 2 seller counts · $2.14 volume | supporting=Recorded token buys: 0; Seller counts across pools: 2; 24h volume across returned pools: $2.1409380752; CoinGecko token-wide 24h volume: $2.1409380752; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 2 sells, 0 buys and $2.14 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (concern); Do a few wallets control a large share?; value=68.7337 | result=68.73% | detail=approximately 655.5 million tokens · approximately $1.52 thousand marked | supporting=Holder count: 3,024; Supply denominator: 953,707,084.464586 tokens (data.attributes.normalized_total_supply); Current token price: $0.000002322869543; Estimated top-10 token quantity: 655,518,166.3146352; Estimated top-10 marked value: $1,522.68318342; Returned token reserve: $1,088.09455136; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 655.5 million tokens, marked at approximately $1.52 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: Cm1du9...yRVgV4; Supply denominator: 953,707,084.464586 tokens (data.attributes.normalized_total_supply); Current token price: $0.000002322869543; Estimated token quantity: 0; Estimated marked value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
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
- Generated headline: **74.55% of supply in the top 10 wallet groups; $2.72 thousand in reported reserves.**
- Generated summary: The 10 largest wallet groups hold approximately 744.1 million tokens; the dollar value is unavailable because the current token price was not reported. A large sale could push the price down. CoinGecko reports $2.72 thousand in token-side reserves across 0 returned pools. That is below $10,000 screening level; an actual quote is still needed. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 744.1 million tokens; the dollar value is unavailable because the current token price was not reported. A large sale could push the price down. CoinGecko reports $2.72 thousand in token-side reserves across 0 returned pools. That is below $10,000 screening level; an actual quote is still needed. Selling restrictions are not verified.
- Counts: concern=2; unknown=2; information=0; favorable=3
- Findings:
  - **Liquidity / reserves** — Risk detected (concern); Is there money available for trading?; value=2720.737659867442 | result=$2.72 thousand | detail=0 returned pools · token-side reserve | supporting=Returned pools: 0; Pool used: Not reported; Top-10 marked value: Not available; Reserve comparison: Not available; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: CoinGecko reports $2.72 thousand in token-side reserves across 0 returned pools. That is below $10,000 screening level; an actual quote is still needed.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected (concern); Do a few wallets control a large share?; value=74.5547 | result=74.55% | detail=approximately 744.1 million tokens · marked value unavailable | supporting=Holder count: 2,384; Supply denominator: 998,064,606.505428 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 744,104,073.1863023; Estimated top-10 marked value: Not available; Returned token reserve: $2,720.73765987; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 744.1 million tokens; the dollar value is unavailable because the current token price was not reported. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · marked value unavailable | supporting=Developer address: GWcvon...XC1FzE; Supply denominator: 998,064,606.505428 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated token quantity: 0; Estimated marked value: Not available; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens; the dollar value is unavailable because the current token price was not reported. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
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
- Generated headline: **95.46% of supply in the top 10 wallet groups; $2.93 thousand in reported reserves.**
- Generated summary: The 10 largest wallet groups hold approximately 931.6 million tokens, marked at approximately $2.55 thousand at the current price. A large sale could push the price down. CoinGecko reports $2.93 thousand in token-side reserves across 1 returned pool. That is below $10,000 screening level; an actual quote is still needed. TAPPY recorded 2 sales in the past 24 hours. Mint and freeze authorities are disabled.
- Generated interpretation: The 10 largest wallet groups hold approximately 931.6 million tokens, marked at approximately $2.55 thousand at the current price. A large sale could push the price down. CoinGecko reports $2.93 thousand in token-side reserves across 1 returned pool. That is below $10,000 screening level; an actual quote is still needed. Selling restrictions are not verified.
- Counts: concern=2; unknown=1; information=1; favorable=3
- Findings:
  - **Liquidity / reserves** — Risk detected (concern); Is there money available for trading?; value=2927.847019240759 | result=$2.93 thousand | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: tappy / SOL; Top-10 marked value: $2,545.24770336; Reserve comparison: Top-10 marked value is 0.9x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: CoinGecko reports $2.93 thousand in token-side reserves across 1 returned pool. That is below $10,000 screening level; an actual quote is still needed.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=2 | result=2 sells in 24h | detail=2 buys · 2 seller counts · $168.90 volume | supporting=Recorded token buys: 2; Seller counts across pools: 2; 24h volume across returned pools: $168.895287139; CoinGecko token-wide 24h volume: $168.895287139; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 2 sells, 2 buys and $168.90 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=95.4588 | result=95.46% | detail=approximately 931.6 million tokens · approximately $2.55 thousand marked | supporting=Holder count: 181; Supply denominator: 975,890,831.984587 tokens (data.attributes.normalized_total_supply); Current token price: $0.000002732202256; Estimated top-10 token quantity: 931,573,677.5225029; Estimated top-10 marked value: $2,545.24770336; Returned token reserve: $2,927.84701924; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 931.6 million tokens, marked at approximately $2.55 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: FfxsMW...UjZk59; Supply denominator: 975,890,831.984587 tokens (data.attributes.normalized_total_supply); Current token price: $0.000002732202256; Estimated token quantity: 0; Estimated marked value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $2.93 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Polymarket PreStocks (POLYMARKET)
- Address: `Pre8AREmFPtoJFT8mQSXQLh56cwJmM7CFDRuoGBZiUP`
- Selection bucket: token-2022
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **72.47% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 3.5 thousand tokens, marked at approximately $295.82 thousand at the current price. A large sale could push the price down. POLYMARKET recorded 84 sales in the past 24 hours. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 3.5 thousand tokens, marked at approximately $295.82 thousand at the current price. A large sale could push the price down. Selling restrictions are not verified.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=226110.33928288214 | result=$226.11 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: POLYMARKET / SOL; Top-10 marked value: $295,820.029944; Reserve comparison: Top-10 marked value is 1.3x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $226.11 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=84 | result=84 sells in 24h | detail=110 buys · 71 seller counts · $6.18 thousand volume | supporting=Recorded token buys: 110; Seller counts across pools: 71; 24h volume across returned pools: $6,176.55859293; CoinGecko token-wide 24h volume: $6,398.21180448; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 84 sells, 110 buys and $6.18 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (concern); Do a few wallets control a large share?; value=72.4741 | result=72.47% | detail=approximately 3.5 thousand tokens · approximately $295.82 thousand marked | supporting=Holder count: 31,039; Supply denominator: 4,814.59900346 tokens (data.attributes.normalized_total_supply); Current token price: $84.7782844761; Estimated top-10 token quantity: 3,489.33729636; Estimated top-10 marked value: $295,820.029944; Returned token reserve: $226,110.339283; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 3.5 thousand tokens, marked at approximately $295.82 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $226.11 thousand in reported reserves; get an actual swap quote for your amount before committing money.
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
- Generated headline: **83.01% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 568.3 million tokens, marked at approximately $569.27 million at the current price. A large sale could push the price down. PYUSD recorded 1,304 sales in the past 24 hours. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 568.3 million tokens, marked at approximately $569.27 million at the current price. A large sale could push the price down. Selling restrictions are not verified.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=15107899.918434853 | result=$15.11 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: PYUSD / USDC; Top-10 marked value: $569,270,929.785; Reserve comparison: Top-10 marked value is 37.7x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $15.11 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=1304 | result=1,304 sells in 24h | detail=507 buys · 398 seller counts · $3.33 million volume | supporting=Recorded token buys: 507; Seller counts across pools: 398; 24h volume across returned pools: $3,329,902.51441; CoinGecko token-wide 24h volume: $7,045,642.90889; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 1,304 sells, 507 buys and $3.33 million in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=83.0136 | result=83.01% | detail=approximately 568.3 million tokens · approximately $569.27 million marked | supporting=Holder count: 59,302; Supply denominator: 684,579,857.029331 tokens (data.attributes.normalized_total_supply); Current token price: $1.0017183798; Estimated top-10 token quantity: 568,294,384.1949006; Estimated top-10 marked value: $569,270,929.785; Returned token reserve: $15,107,899.9184; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 568.3 million tokens, marked at approximately $569.27 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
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
- Generated summary: An active mint authority could create more tokens and reduce each token's share. SPX recorded 2,072 sales in the past 24 hours. Its 10 largest wallet groups hold 17.06% of its supply. Freeze authority is disabled.
- Generated interpretation: An active mint authority could create more tokens and reduce each token's share. The 10 largest wallet groups hold 17.06% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=1; unknown=2; information=3; favorable=1
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=2089451.334560539 | result=$2.09 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: SPX / SOL; Top-10 marked value: $3,125,246.44006; Reserve comparison: Top-10 marked value is 1.5x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $2.09 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=2072 | result=2,072 sells in 24h | detail=2,587 buys · 253 seller counts · $204.69 thousand volume | supporting=Recorded token buys: 2,587; Seller counts across pools: 253; 24h volume across returned pools: $204,685.793337; CoinGecko token-wide 24h volume: $217,989.755785; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 2,072 sells, 2,587 buys and $204.69 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Mint authority** — Risk detected (concern); Can someone create more tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=17.0632 | result=17.06% | detail=approximately 13.2 million tokens · approximately $3.13 million marked | supporting=Holder count: 78,205; Supply denominator: 77,266,837.0194236 tokens (data.attributes.normalized_total_supply); Current token price: $0.2370449205; Estimated top-10 token quantity: 13,184,194.93429829; Estimated top-10 marked value: $3,125,246.44006; Returned token reserve: $2,089,451.33456; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 13.2 million tokens, marked at approximately $3.13 million at the current price. A large sale could push the price down.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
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
- Generated headline: **69.29% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 144.9 million tokens, marked at approximately $144.75 million at the current price. A large sale could push the price down. OUSD recorded 7 sales in the past 24 hours. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 144.9 million tokens, marked at approximately $144.75 million at the current price. A large sale could push the price down. Selling restrictions are not verified.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=7707962.263095983 | result=$7.71 million | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: OUSD / USDC; Top-10 marked value: $144,754,363.248; Reserve comparison: Top-10 marked value is 18.8x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $7.71 million across 1 returned pool. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=7 | result=7 sells in 24h | detail=13 buys · 6 seller counts · $4.31 thousand volume | supporting=Recorded token buys: 13; Seller counts across pools: 6; 24h volume across returned pools: $4,308.03032528; CoinGecko token-wide 24h volume: $4,308.03032528; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 7 sells, 13 buys and $4.31 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (concern); Do a few wallets control a large share?; value=69.2874 | result=69.29% | detail=approximately 144.9 million tokens · approximately $144.75 million marked | supporting=Holder count: 20,870; Supply denominator: 209,104,079.256219 tokens (data.attributes.normalized_total_supply); Current token price: $0.999113652; Estimated top-10 token quantity: 144,882,779.81057352; Estimated top-10 marked value: $144,754,363.248; Returned token reserve: $7,707,962.2631; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 144.9 million tokens, marked at approximately $144.75 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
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
- Generated headline: **99.99% of supply in the top 10 wallet groups; $2.70 thousand in reported reserves.**
- Generated summary: CoinGecko reports only 39 holders, with the 10 largest wallet groups holding 99.99% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. CoinGecko reports $2.70 thousand in token-side reserves across 0 returned pools. That is below $10,000 screening level; an actual quote is still needed. Selling restrictions remain unverified.
- Generated interpretation: CoinGecko reports only 39 holders, with the 10 largest wallet groups holding 99.99% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. CoinGecko reports $2.70 thousand in token-side reserves across 0 returned pools. That is below $10,000 screening level; an actual quote is still needed. Selling restrictions are not verified.
- Counts: concern=2; unknown=5; information=0; favorable=0
- Findings:
  - **Liquidity / reserves** — Risk detected (concern); Is there money available for trading?; value=2700.8921844172255 | result=$2.70 thousand | detail=0 returned pools · token-side reserve | supporting=Returned pools: 0; Pool used: Not reported; Top-10 marked value: Not available; Reserve comparison: Not available; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: CoinGecko reports $2.70 thousand in token-side reserves across 0 returned pools. That is below $10,000 screening level; an actual quote is still needed.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=99.9854 | result=99.99% | detail=approximately 4.82 tokens · marked value unavailable | supporting=Holder count: 39; Supply denominator: 4.82284019 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 4.82213606; Estimated top-10 marked value: Not available; Returned token reserve: $2,700.89218442; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 39 holders, with the 10 largest wallet groups holding 99.99% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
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
- Generated headline: **50.13% of supply in the top 10 wallet groups; the issuer can create more tokens.**
- Generated summary: An active mint authority could create more tokens and reduce each token's share. The 10 largest wallet groups hold approximately 501.3 million tokens, marked at approximately $166.33 million at the current price. A large sale could push the price down. GRASS recorded 4,226 sales in the past 24 hours. Freeze authority is disabled.
- Generated interpretation: An active mint authority could create more tokens and reduce each token's share. The 10 largest wallet groups hold approximately 501.3 million tokens, marked at approximately $166.33 million at the current price. A large sale could push the price down. Selling restrictions are not verified.
- Counts: concern=2; unknown=1; information=2; favorable=2
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=233862.98630142224 | result=$233.86 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: GRASS / SOL; Top-10 marked value: $166,332,448.971; Reserve comparison: Top-10 marked value is 711.2x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $233.86 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=4226 | result=4,226 sells in 24h | detail=4,155 buys · 149 seller counts · $217.65 thousand volume | supporting=Recorded token buys: 4,155; Seller counts across pools: 149; 24h volume across returned pools: $217,653.329756; CoinGecko token-wide 24h volume: $239,197.062447; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 4,226 sells, 4,155 buys and $217.65 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (concern); Do a few wallets control a large share?; value=50.1345 | result=50.13% | detail=approximately 501.3 million tokens · approximately $166.33 million marked | supporting=Holder count: 318,266; Supply denominator: 999,992,305.641258 tokens (data.attributes.normalized_total_supply); Current token price: $0.3317749829; Estimated top-10 token quantity: 501,341,142.4717165; Estimated top-10 marked value: $166,332,448.971; Returned token reserve: $233,862.986301; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 501.3 million tokens, marked at approximately $166.33 million at the current price. A large sale could push the price down.
  - **Mint authority** — Risk detected (concern); Can someone create more tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: 7peJtg...fnEUZ7; Supply denominator: 999,992,305.641258 tokens (data.attributes.normalized_total_supply); Current token price: $0.3317749829; Estimated token quantity: 0; Estimated marked value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Generated next steps:
  - Find out who can create additional tokens and whether new issuance is controlled.
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $233.86 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Uranus (URANUS)
- Address: `BFgdzMkTPdKKJeTipv2njtDEwhKxkgFueJQfJGt1jups`
- Selection bucket: random_inventory
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: URANUS recorded 48 sales in the past 24 hours. Its 10 largest wallet groups hold 41.91% of its supply. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 41.91% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=4; information=3; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=157601.84683342904 | result=$157.60 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: URANUS / USDC; Top-10 marked value: $71,676.2513132; Reserve comparison: Top-10 marked value is 0.5x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $157.60 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=48 | result=48 sells in 24h | detail=60 buys · 35 seller counts · $2.15 thousand volume | supporting=Recorded token buys: 60; Seller counts across pools: 35; 24h volume across returned pools: $2,147.65086862; CoinGecko token-wide 24h volume: $2,148.76629765; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 48 sells, 60 buys and $2.15 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=41.9125 | result=41.91% | detail=approximately 41.9 million tokens · approximately $71.68 thousand marked | supporting=Holder count: 12,053; Supply denominator: 99,979,890.390506 tokens (data.attributes.normalized_total_supply); Current token price: $0.001710484176; Estimated top-10 token quantity: 41,904,071.55992083; Estimated top-10 marked value: $71,676.2513132; Returned token reserve: $157,601.846833; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 41.9 million tokens, marked at approximately $71.68 thousand at the current price. A large sale could push the price down.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $157.60 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### KIN (KIN)
- Address: `kinXdEcpDQeHPEuQnqmUgtYykqKGVFq6CeVX5iAHJq6`
- Selection bucket: random_inventory
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **58.27% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 1.5 trillion tokens, marked at approximately $816.22 thousand at the current price. A large sale could push the price down. KIN recorded 191 sales in the past 24 hours. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 1.5 trillion tokens, marked at approximately $816.22 thousand at the current price. A large sale could push the price down. Selling restrictions are not verified.
- Counts: concern=1; unknown=1; information=2; favorable=3
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=44438.89690989002 | result=$44.44 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: KIN / RAY; Top-10 marked value: $816,224.014411; Reserve comparison: Top-10 marked value is 18.4x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $44.44 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=191 | result=191 sells in 24h | detail=122 buys · 55 seller counts · $693.87 volume | supporting=Recorded token buys: 122; Seller counts across pools: 55; 24h volume across returned pools: $693.873168888; CoinGecko token-wide 24h volume: $855.944242186; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 191 sells, 122 buys and $693.87 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (concern); Do a few wallets control a large share?; value=58.267 | result=58.27% | detail=approximately 1.5 trillion tokens · approximately $816.22 thousand marked | supporting=Holder count: 6,711,450; Supply denominator: 2,647,282,436,687.53 tokens (data.attributes.normalized_total_supply); Current token price: $0.0000005291592981; Estimated top-10 token quantity: 1,542,492,057,384.7231; Estimated top-10 marked value: $816,224.014411; Returned token reserve: $44,438.8969099; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 1.5 trillion tokens, marked at approximately $816.22 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: KrJaxc...VwUJmS; Supply denominator: 2,647,282,436,687.53 tokens (data.attributes.normalized_total_supply); Current token price: $0.0000005291592981; Estimated token quantity: 0; Estimated marked value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $44.44 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### DRINS (DRINS)
- Address: `Cc2ARNpZNWs6vo4weJ79xPdAUxDUxCtYfAuHjDuZpump`
- Selection bucket: random_inventory
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **99.27% of supply in the top 10 wallet groups; $1.44 thousand in reported reserves.**
- Generated summary: The 10 largest wallet groups hold approximately 992.4 million tokens; the dollar value is unavailable because the current token price was not reported. A large sale could push the price down. CoinGecko reports $1.44 thousand in token-side reserves across 0 returned pools. That is below $10,000 screening level; an actual quote is still needed. Mint and freeze authorities are disabled. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 992.4 million tokens; the dollar value is unavailable because the current token price was not reported. A large sale could push the price down. CoinGecko reports $1.44 thousand in token-side reserves across 0 returned pools. That is below $10,000 screening level; an actual quote is still needed. Selling restrictions are not verified.
- Counts: concern=2; unknown=2; information=0; favorable=3
- Findings:
  - **Liquidity / reserves** — Risk detected (concern); Is there money available for trading?; value=1442.7466434899272 | result=$1.44 thousand | detail=0 returned pools · token-side reserve | supporting=Returned pools: 0; Pool used: Not reported; Top-10 marked value: Not available; Reserve comparison: Not available; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: CoinGecko reports $1.44 thousand in token-side reserves across 0 returned pools. That is below $10,000 screening level; an actual quote is still needed.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=99.2683 | result=99.27% | detail=approximately 992.4 million tokens · marked value unavailable | supporting=Holder count: 998; Supply denominator: 999,741,713.152998 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 992,426,603.0378574; Estimated top-10 marked value: Not available; Returned token reserve: $1,442.74664349; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 992.4 million tokens; the dollar value is unavailable because the current token price was not reported. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · marked value unavailable | supporting=Developer address: 5MN8J3...dAV3pq; Supply denominator: 999,741,713.152998 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated token quantity: 0; Estimated marked value: Not available; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens; the dollar value is unavailable because the current token price was not reported. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $1.44 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Selling activity: CoinGecko did not provide enough pool activity to confirm recent sales.
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Bank Of China xStock (BANKCx)
- Address: `Xs3uhDYpQGfkeZ7rrzQgmozWQHC5uDLUa6iAN65qHM1`
- Selection bucket: random_inventory
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **100% of supply in the top 10 wallet groups.**
- Generated summary: CoinGecko reports only 5 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. Selling restrictions remain unverified.
- Generated interpretation: CoinGecko reports only 5 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. Selling restrictions are not verified.
- Counts: concern=1; unknown=6; information=0; favorable=0
- Findings:
  - **Liquidity / reserves** — Not verified; Is there money available for trading?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report trading reserves.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=99.9999 | result=100% | detail=approximately 13.3 million tokens · marked value unavailable | supporting=Holder count: 5; Supply denominator: 13,307,368.3640031 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 13,307,355.05663474; Estimated top-10 marked value: Not available; Returned token reserve: Not reported; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 5 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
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

### MineTard AI (MTard)
- Address: `42yzLyxGDjD5RFFQFYNVy7Pzubz6QPCK7HFK52f1pump`
- Selection bucket: random_inventory
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **64.51% of supply in the top 10 wallet groups; $5.02 thousand in reported reserves.**
- Generated summary: The 10 largest wallet groups hold approximately 644.9 million tokens, marked at approximately $4.84 thousand at the current price. A large sale could push the price down. CoinGecko reports $5.02 thousand in token-side reserves across 1 returned pool. That is below $10,000 screening level; an actual quote is still needed. MTARD recorded 0 sales in the past 24 hours. Mint and freeze authorities are disabled.
- Generated interpretation: The 10 largest wallet groups hold approximately 644.9 million tokens, marked at approximately $4.84 thousand at the current price. A large sale could push the price down. CoinGecko reports $5.02 thousand in token-side reserves across 1 returned pool. That is below $10,000 screening level; an actual quote is still needed. Selling restrictions are not verified.
- Counts: concern=2; unknown=1; information=1; favorable=3
- Findings:
  - **Liquidity / reserves** — Risk detected (concern); Is there money available for trading?; value=5015.91382197824 | result=$5.02 thousand | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: MTard / SOL; Top-10 marked value: $4,838.50853967; Reserve comparison: Top-10 marked value is 1.0x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: CoinGecko reports $5.02 thousand in token-side reserves across 1 returned pool. That is below $10,000 screening level; an actual quote is still needed.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=0 | result=0 sells in 24h | detail=0 buys · 0 seller counts · $0.00 volume | supporting=Recorded token buys: 0; Seller counts across pools: 0; 24h volume across returned pools: $0; CoinGecko token-wide 24h volume: $0; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 0 sells, 0 buys and $0.00 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (concern); Do a few wallets control a large share?; value=64.5072 | result=64.51% | detail=approximately 644.9 million tokens · approximately $4.84 thousand marked | supporting=Holder count: 3,567; Supply denominator: 999,702,542.12519 tokens (data.attributes.normalized_total_supply); Current token price: $0.000007502958151; Estimated top-10 token quantity: 644,880,118.2537806; Estimated top-10 marked value: $4,838.50853967; Returned token reserve: $5,015.91382198; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 644.9 million tokens, marked at approximately $4.84 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: FEANq6...CCJsRJ; Supply denominator: 999,702,542.12519 tokens (data.attributes.normalized_total_supply); Current token price: $0.000007502958151; Estimated token quantity: 0; Estimated marked value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $5.02 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

## Additional unseen validation cases

### jupiter lend JUPUSD (jlJUPUSD)
- Address: `7GxATsNMnaC88vdwd2t3mwrFuQwwGvmYPrUQ4D6FotXk`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **No concerns identified by completed checks; important risks remain unverified.**
- Generated summary: JLJUPUSD recorded 21 sales in the past 24 hours. Its 10 largest wallet groups hold 35.79% of its supply. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold 35.79% of the supply. That shows concentration, not intent. Selling restrictions are not verified.
- Counts: concern=0; unknown=4; information=3; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=30266.785360265752 | result=$30.27 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: jlJUPUSD / USDC; Top-10 marked value: $12,419,232.5952; Reserve comparison: Top-10 marked value is 410.3x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $30.27 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=21 | result=21 sells in 24h | detail=18 buys · 17 seller counts · $38.74 volume | supporting=Recorded token buys: 18; Seller counts across pools: 17; 24h volume across returned pools: $38.7359595769; CoinGecko token-wide 24h volume: $38.7359595769; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 21 sells, 18 buys and $38.74 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=35.792 | result=35.79% | detail=approximately 11.8 million tokens · approximately $12.42 million marked | supporting=Holder count: 3,575; Supply denominator: 33,079,819.393291 tokens (data.attributes.normalized_total_supply); Current token price: $1.0489279657; Estimated top-10 token quantity: 11,839,928.95724672; Estimated top-10 marked value: $12,419,232.5952; Returned token reserve: $30,266.7853603; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 11.8 million tokens, marked at approximately $12.42 million at the current price. A large sale could push the price down.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $30.27 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### BRZ Token (BRZ)
- Address: `BRZbFNQDcWLfcdHmAkqEVnLHCAWKTRf6eHyEaWdZp3JN`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **99.98% of supply in the top 10 wallet groups; $23.38 in reported reserves.**
- Generated summary: CoinGecko reports only 30 holders, with the 10 largest wallet groups holding 99.98% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. CoinGecko reports $23.38 in token-side reserves across 0 returned pools. That is below $10,000 screening level and below the $1,000 heightened level; an actual quote is still needed. Selling restrictions remain unverified.
- Generated interpretation: CoinGecko reports only 30 holders, with the 10 largest wallet groups holding 99.98% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. CoinGecko reports $23.38 in token-side reserves across 0 returned pools. That is below $10,000 screening level and below the $1,000 heightened level; an actual quote is still needed. Selling restrictions are not verified.
- Counts: concern=2; unknown=5; information=0; favorable=0
- Findings:
  - **Liquidity / reserves** — Risk detected (heightened); Is there money available for trading?; value=23.377664561796568 | result=$23.38 | detail=0 returned pools · token-side reserve | supporting=Returned pools: 0; Pool used: Not reported; Top-10 marked value: Not available; Reserve comparison: Not available; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: CoinGecko reports $23.38 in token-side reserves across 0 returned pools. That is below $10,000 screening level and below the $1,000 heightened level; an actual quote is still needed.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=99.9816 | result=99.98% | detail=approximately 433.1 thousand tokens · marked value unavailable | supporting=Holder count: 30; Supply denominator: 433,229.289074 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 433,149.57488481; Estimated top-10 marked value: Not available; Returned token reserve: $23.3776645618; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 30 holders, with the 10 largest wallet groups holding 99.98% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $23.38 in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Selling activity: CoinGecko did not provide enough pool activity to confirm recent sales.
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### Pax Dollar (USDP)
- Address: `HVbpJAQGNpkgBaYBZQBR1t7yFdvaYVp2vCQQfKKEN4tM`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **90.49% of supply in the top 10 wallet groups; $28.80 in reported reserves.**
- Generated summary: The 10 largest wallet groups hold approximately 1.5 million tokens, marked at approximately $1.52 million at the current price. A large sale could push the price down. CoinGecko reports $28.80 in token-side reserves across 2 returned pools. That is below $10,000 screening level and below the $1,000 heightened level; an actual quote is still needed. USDP recorded 1 sales in the past 24 hours. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 1.5 million tokens, marked at approximately $1.52 million at the current price. A large sale could push the price down. CoinGecko reports $28.80 in token-side reserves across 2 returned pools. That is below $10,000 screening level and below the $1,000 heightened level; an actual quote is still needed. Selling restrictions are not verified.
- Counts: concern=2; unknown=4; information=1; favorable=0
- Findings:
  - **Liquidity / reserves** — Risk detected (heightened); Is there money available for trading?; value=28.799970924134133 | result=$28.80 | detail=2 returned pools · token-side reserve | supporting=Returned pools: 2; Pool used: Not reported; Top-10 marked value: $1,517,634.71365; Reserve comparison: Top-10 marked value is 52695.7x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: CoinGecko reports $28.80 in token-side reserves across 2 returned pools. That is below $10,000 screening level and below the $1,000 heightened level; an actual quote is still needed.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=1 | result=1 sells in 24h | detail=10 buys · 1 seller counts · $23.26 volume | supporting=Recorded token buys: 10; Seller counts across pools: 1; 24h volume across returned pools: $23.2603025095; CoinGecko token-wide 24h volume: $23.2603025095; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 1 sells, 10 buys and $23.26 in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=90.4886 | result=90.49% | detail=approximately 1.5 million tokens · approximately $1.52 million marked | supporting=Holder count: 170,300; Supply denominator: 1,694,980.254202 tokens (data.attributes.normalized_total_supply); Current token price: $0.9894839169; Estimated top-10 token quantity: 1,533,763.90230383; Estimated top-10 marked value: $1,517,634.71365; Returned token reserve: $28.7999709241; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 1.5 million tokens, marked at approximately $1.52 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $28.80 in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### EURØP (EUROP)
- Address: `euro5sNHrZC2wu2RoLvy6xxoVMc3Qnd1vjxoWf4MftA`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **99.82% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 2.2 million tokens, marked at approximately $2.39 million at the current price. A large sale could push the price down. EUROP recorded 464 sales in the past 24 hours. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 2.2 million tokens, marked at approximately $2.39 million at the current price. A large sale could push the price down. Selling restrictions are not verified.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=563246.9469867109 | result=$563.25 thousand | detail=2 returned pools · token-side reserve | supporting=Returned pools: 2; Pool used: EUROP / USDC; Top-10 marked value: $2,387,219.0367; Reserve comparison: Top-10 marked value is 4.2x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $563.25 thousand across 2 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=464 | result=464 sells in 24h | detail=301 buys · 87 seller counts · $102.83 thousand volume | supporting=Recorded token buys: 301; Seller counts across pools: 87; 24h volume across returned pools: $102,830.62902; CoinGecko token-wide 24h volume: $102,830.62902; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 464 sells, 301 buys and $102.83 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=99.8204 | result=99.82% | detail=approximately 2.2 million tokens · approximately $2.39 million marked | supporting=Holder count: 150; Supply denominator: 2,216,464.307924 tokens (data.attributes.normalized_total_supply); Current token price: $1.0789770842; Estimated top-10 token quantity: 2,212,483.53802697; Estimated top-10 marked value: $2,387,219.0367; Returned token reserve: $563,246.946987; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 2.2 million tokens, marked at approximately $2.39 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $563.25 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### tGBP (tGBP)
- Address: `2zMqyX4AYCk6mgy5UZ2S7zUaLxwERhK5WjqDzkPPbSpW`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **99.32% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 210.8 thousand tokens, marked at approximately $272.84 thousand at the current price. A large sale could push the price down. TGBP recorded 118 sales in the past 24 hours. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 210.8 thousand tokens, marked at approximately $272.84 thousand at the current price. A large sale could push the price down. Selling restrictions are not verified.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=154999.00821427986 | result=$155.00 thousand | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: tGBP / USDC; Top-10 marked value: $272,844.804743; Reserve comparison: Top-10 marked value is 1.8x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $155.00 thousand across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=118 | result=118 sells in 24h | detail=83 buys · 18 seller counts · $20.55 thousand volume | supporting=Recorded token buys: 83; Seller counts across pools: 18; 24h volume across returned pools: $20,546.2635472; CoinGecko token-wide 24h volume: $20,544.5775058; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 118 sells, 83 buys and $20.55 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=99.3232 | result=99.32% | detail=approximately 210.8 thousand tokens · approximately $272.84 thousand marked | supporting=Holder count: 190; Supply denominator: 212,244.21598017 tokens (data.attributes.normalized_total_supply); Current token price: $1.294282627; Estimated top-10 token quantity: 210,807.74712641; Estimated top-10 marked value: $272,844.804743; Returned token reserve: $154,999.008214; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 210.8 thousand tokens, marked at approximately $272.84 thousand at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $155.00 thousand in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### USDGO (USDGO)
- Address: `72puLt71H93Z9CzHuBRTwFpL4TG3WZUhnoCC7p8gxigu`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **95.35% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 1.1 billion tokens, marked at approximately $1.07 billion at the current price. A large sale could push the price down. USDGO recorded 13 sales in the past 24 hours. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 1.1 billion tokens, marked at approximately $1.07 billion at the current price. A large sale could push the price down. Selling restrictions are not verified.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=4018300.241556631 | result=$4.02 million | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: USDGO / USDC; Top-10 marked value: $1,074,630,875.78; Reserve comparison: Top-10 marked value is 267.4x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $4.02 million across 1 returned pool. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=13 | result=13 sells in 24h | detail=16 buys · 12 seller counts · $157.34 thousand volume | supporting=Recorded token buys: 16; Seller counts across pools: 12; 24h volume across returned pools: $157,343.085139; CoinGecko token-wide 24h volume: $157,343.085139; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 13 sells, 16 buys and $157.34 thousand in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=95.3513 | result=95.35% | detail=approximately 1.1 billion tokens · approximately $1.07 billion marked | supporting=Holder count: 539; Supply denominator: 1,127,462,857.60829 tokens (data.attributes.normalized_total_supply); Current token price: $0.9996096779; Estimated top-10 token quantity: 1,075,050,491.7466533; Estimated top-10 marked value: $1,074,630,875.78; Returned token reserve: $4,018,300.24156; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 1.1 billion tokens, marked at approximately $1.07 billion at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $4.02 million in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### EUR CoinVertible (EURCV)
- Address: `DghpMkatCiUsofbTmid3M3kAbDTPqDwKiYHnudXeGG52`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **99.96% of supply in the top 10 wallet groups.**
- Generated summary: CoinGecko reports only 32 holders, with the 10 largest wallet groups holding 99.96% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. Selling restrictions remain unverified.
- Generated interpretation: CoinGecko reports only 32 holders, with the 10 largest wallet groups holding 99.96% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent. Selling restrictions are not verified.
- Counts: concern=1; unknown=6; information=0; favorable=0
- Findings:
  - **Liquidity / reserves** — Not verified; Is there money available for trading?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report trading reserves.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=99.9625 | result=99.96% | detail=approximately 1.6 million tokens · marked value unavailable | supporting=Holder count: 32; Supply denominator: 1,597,779.39 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 1,597,180.22272875; Estimated top-10 marked value: Not available; Returned token reserve: Not reported; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 32 holders, with the 10 largest wallet groups holding 99.96% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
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

### Global Dollar (USDG)
- Address: `2u1tszSeqZ3qBWF3uNGPFc8TzMk2tdiwknnRMWGWjGWH`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **66.31% of supply in the top 10 wallet groups.**
- Generated summary: The 10 largest wallet groups hold approximately 215.5 million tokens, marked at approximately $216.09 million at the current price. A large sale could push the price down. USDG recorded 8,997 sales in the past 24 hours. Selling restrictions remain unverified.
- Generated interpretation: The 10 largest wallet groups hold approximately 215.5 million tokens, marked at approximately $216.09 million at the current price. A large sale could push the price down. Selling restrictions are not verified.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=16195464.000328468 | result=$16.20 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: USDG / USDC; Top-10 marked value: $216,085,869.894; Reserve comparison: Top-10 marked value is 13.3x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $16.20 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=8997 | result=8,997 sells in 24h | detail=11,637 buys · 656 seller counts · $7.87 million volume | supporting=Recorded token buys: 11,637; Seller counts across pools: 656; 24h volume across returned pools: $7,870,679.39839; CoinGecko token-wide 24h volume: $18,529,784.7089; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 8,997 sells, 11,637 buys and $7.87 million in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (concern); Do a few wallets control a large share?; value=66.3114 | result=66.31% | detail=approximately 215.5 million tokens · approximately $216.09 million marked | supporting=Holder count: 31,244; Supply denominator: 325,042,931.595161 tokens (data.attributes.normalized_total_supply); Current token price: $1.002530157; Estimated top-10 token quantity: 215,540,518.54179364; Estimated top-10 marked value: $216,085,869.894; Returned token reserve: $16,195,464.0003; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 215.5 million tokens, marked at approximately $216.09 million at the current price. A large sale could push the price down.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Generated next steps:
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $16.20 million in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### USDT (USDT)
- Address: `Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **60.99% of supply in the top 10 wallet groups; the issuer can create more tokens and freeze token accounts.**
- Generated summary: An active freeze authority could stop you from moving or selling these tokens. An active mint authority could create more tokens and reduce each token's share. The 10 largest wallet groups hold approximately 2.3 billion tokens, marked at approximately $2.34 billion at the current price. A large sale could push the price down. USDT recorded 34,979 sales in the past 24 hours.
- Generated interpretation: An active freeze authority could stop you from moving or selling these tokens. An active mint authority could create more tokens and reduce each token's share. The 10 largest wallet groups hold approximately 2.3 billion tokens, marked at approximately $2.34 billion at the current price. A large sale could push the price down.
- Counts: concern=3; unknown=1; information=2; favorable=1
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=91559968.65240623 | result=$91.56 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: BCH / USDT; Top-10 marked value: $2,338,800,474.22; Reserve comparison: Top-10 marked value is 25.5x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $91.56 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=34979 | result=34,979 sells in 24h | detail=34,391 buys · 6,497 seller counts · $7.18 million volume | supporting=Recorded token buys: 34,391; Seller counts across pools: 6,497; 24h volume across returned pools: $7,184,792.61772; CoinGecko token-wide 24h volume: $20,313,161.0889; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 34,979 sells, 34,391 buys and $7.18 million in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (concern); Do a few wallets control a large share?; value=60.9901 | result=60.99% | detail=approximately 2.3 billion tokens · approximately $2.34 billion marked | supporting=Holder count: 2,960,999; Supply denominator: 3,839,902,552.91166 tokens (data.attributes.normalized_total_supply); Current token price: $0.9986507318; Estimated top-10 token quantity: 2,341,960,406.9233747; Estimated top-10 marked value: $2,338,800,474.22; Returned token reserve: $91,559,968.6524; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 2.3 billion tokens, marked at approximately $2.34 billion at the current price. A large sale could push the price down.
  - **Mint authority** — Risk detected (concern); Can someone create more tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: F2NRd2...y4N8oW; Supply denominator: 3,839,902,552.91166 tokens (data.attributes.normalized_total_supply); Current token price: $0.9986507318; Estimated token quantity: 0; Estimated marked value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Freeze authority** — Risk detected (concern); Can someone freeze my tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active freeze authority could stop you from moving or selling these tokens.
- Generated next steps:
  - Find out who controls the freeze authority and why they can freeze token accounts.
  - Find out who can create additional tokens and whether new issuance is controlled.
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $91.56 million in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### World Liberty Financial USD (USD1)
- Address: `USD1ttGY1N17NEEHLmELoaybftRBUSErhqYiQzvEmuB`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Generated headline: **98.23% of supply in the top 10 wallet groups; the issuer can create more tokens and freeze token accounts.**
- Generated summary: The 10 largest wallet groups hold approximately 526.2 million tokens, marked at approximately $526.91 million at the current price. A large sale could push the price down. An active freeze authority could stop you from moving or selling these tokens. An active mint authority could create more tokens and reduce each token's share. USD1 recorded 15,608 sales in the past 24 hours.
- Generated interpretation: The 10 largest wallet groups hold approximately 526.2 million tokens, marked at approximately $526.91 million at the current price. A large sale could push the price down. An active freeze authority could stop you from moving or selling these tokens. An active mint authority could create more tokens and reduce each token's share.
- Counts: concern=3; unknown=1; information=2; favorable=1
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=23852215.241573676 | result=$23.85 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: USD1 / USDC; Top-10 marked value: $526,912,497.779; Reserve comparison: Top-10 marked value is 22.1x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $23.85 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Sales recorded; Are people actually selling?; value=15608 | result=15,608 sells in 24h | detail=15,354 buys · 1,336 seller counts · $3.24 million volume | supporting=Recorded token buys: 15,354; Seller counts across pools: 1,336; 24h volume across returned pools: $3,244,410.19803; CoinGecko token-wide 24h volume: $3,369,267.44034; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 15,608 sells, 15,354 buys and $3.24 million in returned-pool volume over 24 hours. Recorded sales do not guarantee your sale will work.
  - **Holder concentration** — Risk detected (heightened); Do a few wallets control a large share?; value=98.2322 | result=98.23% | detail=approximately 526.2 million tokens · approximately $526.91 million marked | supporting=Holder count: 37,437; Supply denominator: 535,649,256.230722 tokens (data.attributes.normalized_total_supply); Current token price: $1.0013920123; Estimated top-10 token quantity: 526,180,048.6790753; Estimated top-10 marked value: $526,912,497.779; Returned token reserve: $23,852,215.2416; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 526.2 million tokens, marked at approximately $526.91 million at the current price. A large sale could push the price down.
  - **Mint authority** — Risk detected (concern); Can someone create more tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · $0.00 marked | supporting=Developer address: Box9BA...SDZMKz; Supply denominator: 535,649,256.230722 tokens (data.attributes.normalized_total_supply); Current token price: $1.0013920123; Estimated token quantity: 0; Estimated marked value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, marked at approximately $0.00 at the current price. Other wallets or developer connections may not be included.
  - **Freeze authority** — Risk detected (concern); Can someone freeze my tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active freeze authority could stop you from moving or selling these tokens.
- Generated next steps:
  - Find out who controls the freeze authority and why they can freeze token accounts.
  - Find out who can create additional tokens and whether new issuance is controlled.
  - Identify whether the largest wallet groups are exchanges, liquidity pools, burn addresses or private wallets.
  - Independently check whether you can sell the token before committing money; this report could not verify it.
  - The report shows $23.85 million in reported reserves; get an actual swap quote for your amount before committing money.
  - Confirm the token address from its official source, investigate liquidity locks and creator wallet history, and pause if anyone is pressuring you to buy quickly.
- Important unresolved uncertainty:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

## Threshold boundary tests

These synthetic boundary checks use isolated fixture values so each documented inclusive/exclusive cutoff is tested independently. They do not count as CoinGecko tokens.

- **Reported reserves at $10,000** — PASS; expected `context/none`, received `context/none`.
- **Reported reserves below $10,000** — PASS; expected `concern/concern`, received `concern/concern`.
- **Reported reserves at $1,000** — PASS; expected `concern/concern`, received `concern/concern`.
- **Reported reserves below $1,000** — PASS; expected `concern/heightened`, received `concern/heightened`.
- **Reported holders at 100** — PASS; expected `context/none`, received `context/none`.
- **Reported holders below 100** — PASS; expected `concern/concern`, received `concern/concern`.
- **Reported holders at 10** — PASS; expected `concern/concern`, received `concern/concern`.
- **Reported holders below 10** — PASS; expected `concern/heightened`, received `concern/heightened`.
- **Low holder count with missing top-10 share** — PASS; expected `concern/heightened`, received `concern/heightened`.
- **Missing top-10 share with broad holder count** — PASS; expected `unknown/none`, received `unknown/none`.
- **Top-10 concentration at 50%** — PASS; expected `context/none`, received `context/none`.
- **Top-10 concentration above 50%** — PASS; expected `concern/concern`, received `concern/concern`.
- **Top-10 concentration at 80%** — PASS; expected `concern/concern`, received `concern/concern`.
- **Top-10 concentration above 80%** — PASS; expected `concern/heightened`, received `concern/heightened`.
- **Developer-linked holdings below 10%** — PASS; expected `context/none`, received `context/none`.
- **Developer-linked holdings at 10%** — PASS; expected `concern/concern`, received `concern/concern`.
- **Developer-linked holdings at 25%** — PASS; expected `concern/heightened`, received `concern/heightened`.
## Unexpected or potentially misleading results

- No rule-audit observations were generated by the automated checks.

## Review of potentially misleading classifications

- Wrapped SOL is established but its top-10 concentration was 59.58%, which triggered the fixed concentration concern rule. The report describes wallet-group concentration and possible price exposure; it does not call Wrapped SOL fraudulent or unfamiliar. This is an intentional review signal and a reminder that concentration can reflect legitimate protocol, exchange or custody structures.
- Ponke, crow with knife, Wrapped Ethereum (Sollet), SPX6900 (Wormhole) returned CoinGecko-reported active authority findings. For centralized or wrapped assets, that may be part of the operating model; BeforeYouBuy surfaces the control and its financial consequence without calling the token fraudulent or safe.
- Compounding Open Dollar, Frax USD, Magic USDC Generator, Jetcat received reserve screening concerns because the reported token-side reserve was below the documented cutoff. The rule does not estimate price impact or claim that the reported reserve is all available market depth; users are directed to obtain an actual swap quote.
- No threshold was changed for a named token, and no token name, symbol, logo, category or popularity is used by the report handler to create a financial classification.

## Generalization assessment

The report handler uses the returned fields and does not branch on token name, symbol, logo or address for financial findings. The curated educational note remains a separate exact-address presentation rule. The reused and additional samples test the revised numeric screening policy against previously unseen addresses; a triggered indicator remains a reason to investigate, not evidence that a token is fraudulent or unsafe.

The strongest supported conclusions remain: CoinGecko-supplied active authorities and positive selling-restriction indicators are surfaced as reported security concerns; the documented reserve, holder-count, concentration and developer rules are clearly identified as BeforeYouBuy screening classifications; missing data remains Not verified; recorded selling activity is market context, not proof of future sellability. Historical sales are not treated as proof of future sellability, and estimated values are not presented as executable proceeds.

## Remaining limitations

- CoinGecko coverage and fields change over time; this is a dated validation snapshot.
- A reported reserve is not a guaranteed withdrawal amount, executable quote or complete market-depth model.
- Holder groups may include exchanges, pools, burn addresses or related wallets; percentages do not identify independent people or intent.
- Developer holdings cover only the developer-linked address CoinGecko identifies.
- Unknown honeypot/selling-restriction values remain unknown; no confirmed honeypot was inferred from missing data.
- This validation does not verify liquidity locks, complete creator history, impersonation, endorsement, future price movement or future sellability.

## Validation conclusion

The reused and additional samples, plus all threshold boundary tests, did not contradict the centralized screening rules or reveal token-name-specific financial classifications or credential/data leakage. This supports generalization of the tested rules, but not a claim of safety, fraud prediction or complete market coverage. No overall safety score or token-specific exception is justified.
