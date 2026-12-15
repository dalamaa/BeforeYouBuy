# BeforeYouBuy — Final independent validation

**Validation run:** 2026-12-12T10:20:05.032Z
**Application commit under test:** e95a85f
**Record status:** Historical validation snapshot; subsequent UI polish and documentation commits do not change the recorded results.
**Data source:** CoinGecko Analyst API through the existing server-side report handler; credentials were loaded from `.env` and are not included here.

**Policy clarification:** The original validator treated every top-10 concentration value above 50% as a concern. The current implementation intentionally keeps a 50–80% signal as context when the reported holder base is broad, reported reserves are at least $10,000, and recent market activity is present. The observations below are preserved as part of this historical record, but they are expected contextual classifications rather than unresolved token-specific exceptions.

## Decision before testing

This validation evaluates the revised release without demo-address financial exceptions. The screening rules were fixed before testing: CoinGecko-reported active mint/freeze authority is a concern; a positive CoinGecko selling-restriction indicator is a heightened concern; missing values are Not verified; reported reserves below $10000 are concerns and below $1000 heightened; fewer than 100 reported holders are concerns and fewer than 10 heightened; top-10 concentration above 50% is reviewed as a concern unless the broad-market contextual conditions apply, and above 80% is heightened; developer-linked holdings at or above 10% are concerns and at or above 25% heightened. These are transparent screening heuristics, not externally validated fraud standards and do not establish safety.

The discovery sample immediately before this revalidation found seven general interpretation gaps under the former no-threshold baseline, including Coca-Cola's $0.93 reserve / two-holder result and other one-to-six-holder results. The underlying rules were corrected centrally; no token-specific exception was added. This fresh sample tests the revised rules.

## Selection method

CoinGecko's active coins/list?include_platform=true inventory returned **20882** listed assets, of which **6895** had a Solana platform address after excluding the five curated demo addresses. I reused the 30-address deterministic sample dated 2026-12-12-revalidation, then selected **10** additional previously unseen addresses using a second deterministic seed dated 2026-12-12-additional-10, excluding all demos and reused addresses. Both samples were drawn from CoinGecko market-category intersections for stablecoins, Solana meme coins, wrapped tokens, Token-2022 and the Solana ecosystem, plus a random full-inventory bucket. No token was removed because its result was inconvenient; every selected address is listed below with its outcome. Category membership describes the selection pool, not a claim about token safety.

Reused independent sample outcome: **30/30** generated reports; **0/30** requests did not produce a report. Additional unseen sample outcome: **10/10** generated reports; **0/10** requests did not produce a report. Failed requests remain recorded and were not treated as safe.

## Five curated demo tokens

### Coca-Cola (Coca-Cola)
- Address: `zSeMJ35cs64gxDJ8L1BUUYxqMyVUWQcsDtnFmPWpump`
- Selection bucket: curated_demo
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Avoid this token for now**
- Why: Less than $1 in reported trading reserves. You could struggle to sell even a small investment and get your money back. CoinGecko reports only 2 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
- Money consequence: There may not be enough trading money to turn even a small holding back into cash.
- Reassuring signals: 147 token sales were recorded in the last 24 hours. Minting and transfer-freezing authorities are disabled.
- Counts: concern=2; unknown=1; information=1; favorable=3
- Findings:
  - **Liquidity / reserves** — Very little trading money (heightened); Is there money available for trading?; value=0.934426953652359 | result=$0.93 | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: Coca-Cola / SOL; Top-10 estimated dollar value: $1.0422474624; Reserve comparison: Top-10 estimated dollar value is 1.1x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Less than $1 in reported trading reserves. You could struggle to sell even a small investment and get your money back.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=147 | result=147 sells in 24h | detail=152 buys · 18 sellers reported · $364.93 volume | supporting=Recorded token buys: 152; Sellers reported across pools: 18; 24h volume across returned pools: $364.929213659; CoinGecko token-wide 24h volume: $364.929213659; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 147 sales, 152 buys and $364.93 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=100.0 | result=100% | detail=approximately 2 billion tokens · estimated at approximately $1.04 | supporting=Holder count: 2; Supply denominator: 2,000,000,000 tokens (data.attributes.normalized_total_supply); Current token price: $0.0000000005211237312; Estimated top-10 token quantity: 2,000,000,000; Estimated top-10 dollar value: $1.0422474624; Returned token reserve: $0.934426953652; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 2 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated at $0 | supporting=Developer address: 6jgadv...V8cgBb; Supply denominator: 2,000,000,000 tokens (data.attributes.normalized_total_supply); Current token price: $0.0000000005211237312; Estimated token quantity: 0; Estimated dollar value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, estimated at approximately $0 using the reported token price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: Do not risk money on this token while these exit and market conditions remain.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Wrapped SOL (SOL)
- Address: `So11111111111111111111111111111111111111112`
- Selection bucket: curated_demo
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **No major concerns found**
- Why: CoinGecko recorded 249 sales, 701 buys and $17.52 million in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
- Money consequence: Recent buying and selling activity shows a functioning market at the time checked, but it does not guarantee the market will still be there when you sell.
- Reassuring signals: 249 token sales were recorded in the last 24 hours. $15.66 billion in trading reserves was reported. Minting and transfer-freezing authorities are disabled.
- Counts: concern=0; unknown=2; information=3; favorable=2
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=15663123788.496576 | result=$15.66 billion | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: MONERO / SOL; Top-10 estimated dollar value: $483,396,430.392; Reserve comparison: Top-10 estimated dollar value is 0.0x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $15.66 billion across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=249 | result=249 sells in 24h | detail=701 buys · 24 sellers reported · $17.52 million volume | supporting=Recorded token buys: 701; Sellers reported across pools: 24; 24h volume across returned pools: $17,521,341.0665; CoinGecko token-wide 24h volume: $1,977,007,560.23; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 249 sales, 701 buys and $17.52 million in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=59.6826 | result=59.68% | detail=approximately 8.37 million tokens · estimated at approximately $483.4 million | supporting=Holder count: 3,923,955; Supply denominator: 14,016,437.5891228 tokens (data.attributes.normalized_total_supply); Current token price: $57.7853911135; Estimated top-10 token quantity: 8,365,374.3805658; Estimated top-10 dollar value: $483,396,430.392; Returned token reserve: $15,663,123,788.5; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 8.37 million tokens, estimated at approximately $483.4 million using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: No major concerns were found in the available checks. That is a limited positive finding, not a promise of safety or profit.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.

### USD Coin (USDC)
- Address: `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v`
- Selection bucket: curated_demo
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Important control risks identified**
- Why: An active freeze authority could stop you from moving or selling these tokens. An active mint authority could create more tokens and reduce each token's share.
- Money consequence: An authorized party can freeze token accounts, which could prevent you from transferring or selling.
- Reassuring signals: 353 token sales were recorded in the last 24 hours. $296.63 million in trading reserves was reported. The 10 largest wallet groups hold approximately 3.58 billion tokens, estimated at approximately $3.58 billion using the reported token price. If one of these large owners sells, the price could fall quickly.
- Counts: concern=2; unknown=2; information=3; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=296630602.5930902 | result=$296.63 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: Stellar / USDC; Top-10 estimated dollar value: $3,575,922,641.76; Reserve comparison: Top-10 estimated dollar value is 12.1x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $296.63 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=353 | result=353 sells in 24h | detail=621 buys · 14 sellers reported · $8.67 million volume | supporting=Recorded token buys: 621; Sellers reported across pools: 14; 24h volume across returned pools: $8,665,807.2505; CoinGecko token-wide 24h volume: $427,472,512.418; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 353 sales, 621 buys and $8.67 million in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Mint authority** — More tokens can be created (concern); Can someone create more tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=42.1714 | result=42.17% | detail=approximately 3.58 billion tokens · estimated at approximately $3.58 billion | supporting=Holder count: 9,681,969; Supply denominator: 8,497,217,929.73272 tokens (data.attributes.normalized_total_supply); Current token price: $0.9979145144; Estimated top-10 token quantity: 3,583,395,762.0193043; Estimated top-10 dollar value: $3,575,922,641.76; Returned token reserve: $296,630,602.593; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 3.58 billion tokens, estimated at approximately $3.58 billion using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Freeze authority** — Tokens can be frozen (concern); Can someone freeze my tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active freeze authority could stop you from moving or selling these tokens.
- Bottom line: The market may be active, but an authority can change how the token behaves. Treat that control as a material risk.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.

### Bonk (Bonk)
- Address: `DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263`
- Selection bucket: curated_demo
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **No major concerns found**
- Why: CoinGecko recorded 5,380 sales, 4,377 buys and $200,676.14 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
- Money consequence: Recent buying and selling activity shows a functioning market at the time checked, but it does not guarantee the market will still be there when you sell.
- Reassuring signals: 5,380 token sales were recorded in the last 24 hours. $1.27 million in trading reserves was reported. Minting and transfer-freezing authorities are disabled.
- Counts: concern=0; unknown=1; information=3; favorable=3
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=1273475.9213758563 | result=$1.27 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: Bonk / SOL; Top-10 estimated dollar value: $66,834,855.6251; Reserve comparison: Top-10 estimated dollar value is 52.5x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $1.27 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=5380 | result=5,380 sells in 24h | detail=4,377 buys · 2,298 sellers reported · $200,676.14 volume | supporting=Recorded token buys: 4,377; Sellers reported across pools: 2,298; 24h volume across returned pools: $200,676.137598; CoinGecko token-wide 24h volume: $232,897.55313; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 5,380 sales, 4,377 buys and $200,676.14 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=40.3856 | result=40.39% | detail=approximately 35.54 trillion tokens · estimated at approximately $66.83 million | supporting=Holder count: 1,015,288; Supply denominator: 87,994,253,719,639.6 tokens (data.attributes.normalized_total_supply); Current token price: $0.000001880711423; Estimated top-10 token quantity: 35,537,007,330,198.766; Estimated top-10 dollar value: $66,834,855.6251; Returned token reserve: $1,273,475.92138; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 35.54 trillion tokens, estimated at approximately $66.83 million using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated at $0 | supporting=Developer address: ERo5Ri...6DmDQG; Supply denominator: 87,994,253,719,639.6 tokens (data.attributes.normalized_total_supply); Current token price: $0.000001880711423; Estimated token quantity: 0; Estimated dollar value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, estimated at approximately $0 using the reported token price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: No major concerns were found in the available checks. That is a limited positive finding, not a promise of safety or profit.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Don't Jeet This (DJT)
- Address: `4KQQryJ97msTZFAhJSeYACLH8RmgAjQuLpN2NZTRpump`
- Selection bucket: curated_demo
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Avoid this token for now**
- Why: Only $1,323.46 in reported trading reserves across 1 returned pool. You could struggle to sell even a small investment and get your money back. CoinGecko reports only 1 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
- Money consequence: The token may not have enough trading money to absorb your sale, so getting your initial money back could be difficult.
- Reassuring signals: 21 token sales were recorded in the last 24 hours. Minting and transfer-freezing authorities are disabled.
- Counts: concern=2; unknown=1; information=1; favorable=3
- Findings:
  - **Liquidity / reserves** — Thin trading market (concern); Is there money available for trading?; value=1323.4618803111234 | result=$1,323.46 | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: DJT / SOL; Top-10 estimated dollar value: $1,668.720061; Reserve comparison: Top-10 estimated dollar value is 1.3x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Only $1,323.46 in reported trading reserves across 1 returned pool. You could struggle to sell even a small investment and get your money back.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=21 | result=21 sells in 24h | detail=22 buys · 10 sellers reported · $773.85 volume | supporting=Recorded token buys: 22; Sellers reported across pools: 10; 24h volume across returned pools: $773.854969229; CoinGecko token-wide 24h volume: $773.854969229; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 21 sales, 22 buys and $773.85 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=100.0 | result=100% | detail=approximately 1 billion tokens · estimated at approximately $1,668.72 | supporting=Holder count: 1; Supply denominator: 1,000,000,000 tokens (data.attributes.normalized_total_supply); Current token price: $0.000001668720061; Estimated top-10 token quantity: 1,000,000,000; Estimated top-10 dollar value: $1,668.720061; Returned token reserve: $1,323.46188031; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 1 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated at $0 | supporting=Developer address: 2SssDA...fbE8GN; Supply denominator: 1,000,000,000 tokens (data.attributes.normalized_total_supply); Current token price: $0.000001668720061; Estimated token quantity: 0; Estimated dollar value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, estimated at approximately $0 using the reported token price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: Do not risk money on this token while these exit and market conditions remain.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

## Independent validation cases

### USDtb (USDtb)
- Address: `8yXrtJ54jZtE84xEBzTESKuegjcAkAuDrdAhRd8i8n3T`
- Selection bucket: stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Avoid this token for now**
- Why: CoinGecko reports only 24 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
- Money consequence: A sudden fall could leave you unable to recover what you put in.
- Reassuring signals: None identified.
- Counts: concern=1; unknown=6; information=0; favorable=0
- Findings:
  - **Liquidity / reserves** — Not verified; Is there money available for trading?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report trading reserves.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=99.9994 | result=100% | detail=approximately 30.27 million tokens · estimated dollar value unavailable | supporting=Holder count: 24; Supply denominator: 30,271,706.74 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 30,271,525.10975956; Estimated top-10 dollar value: Not available; Returned token reserve: Not reported; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 24 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Do not risk money on this token while these exit and market conditions remain.
- Unanswered:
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
- Verdict: **High risk — proceed with caution**
- Why: The 10 largest wallet groups hold approximately 108.47 million tokens, estimated at approximately $108.19 million using the reported token price. If one of these large owners sells, the price could fall quickly.
- Money consequence: A sudden fall could leave you unable to recover what you put in.
- Reassuring signals: 22,504 token sales were recorded in the last 24 hours. $692,348.14 in trading reserves was reported.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=692348.1384505162 | result=$692,348.14 | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: CASH / USDC; Top-10 estimated dollar value: $108,194,009.006; Reserve comparison: Top-10 estimated dollar value is 156.3x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $692,348.14 across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=22504 | result=22,504 sells in 24h | detail=14,512 buys · 8,788 sellers reported · $3.4 million volume | supporting=Recorded token buys: 14,512; Sellers reported across pools: 8,788; 24h volume across returned pools: $3,396,617.04315; CoinGecko token-wide 24h volume: $7,697,654.83881; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 22,504 sales, 14,512 buys and $3.4 million in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=80.0392 | result=80.04% | detail=approximately 108.47 million tokens · estimated at approximately $108.19 million | supporting=Holder count: 833,880; Supply denominator: 135,517,761.523227 tokens (data.attributes.normalized_total_supply); Current token price: $0.9974801337; Estimated top-10 token quantity: 108,467,332.18109871; Estimated top-10 dollar value: $108,194,009.006; Returned token reserve: $692,348.138451; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 108.47 million tokens, estimated at approximately $108.19 million using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Only proceed if you are prepared to lose the money and accept that selling or value can be difficult.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### Compounding Open Dollar (cUSDO)
- Address: `BnANu5CtUogLqcvBNByJuwaRvRxNtVuDcAytwjsUUtqs`
- Selection bucket: stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Avoid this token for now**
- Why: Less than $1 in reported trading reserves. You could struggle to sell even a small investment and get your money back. CoinGecko reports only 16 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
- Money consequence: There may not be enough trading money to turn even a small holding back into cash.
- Reassuring signals: None identified.
- Counts: concern=2; unknown=5; information=0; favorable=0
- Findings:
  - **Liquidity / reserves** — Very little trading money (heightened); Is there money available for trading?; value=0 | result=$0 | detail=0 returned pools · token-side reserve | supporting=Returned pools: 0; Pool used: Not reported; Top-10 estimated dollar value: Not available; Reserve comparison: Not available; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Less than $1 in reported trading reserves. You could struggle to sell even a small investment and get your money back.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=99.9985 | result=100% | detail=approximately 1,501.02 tokens · estimated dollar value unavailable | supporting=Holder count: 16; Supply denominator: 1,501.038311 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 1,501.01579543; Estimated top-10 dollar value: Not available; Returned token reserve: $0; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 16 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Do not risk money on this token while these exit and market conditions remain.
- Unanswered:
  - Selling activity: CoinGecko did not provide enough pool activity to confirm recent sales.
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### Frax USD (frxUSD)
- Address: `GzX1ireZDU865FiMaKrdVB1H6AE8LAqWYCg6chrMrfBw`
- Selection bucket: stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Avoid this token for now**
- Why: Only $459.32 in reported trading reserves across 2 returned pools. You could struggle to sell even a small investment and get your money back. The 10 largest wallet groups hold approximately 349,849.74 tokens, estimated at approximately $346,988.72 using the reported token price. If one of these large owners sells, the price could fall quickly.
- Money consequence: There may not be enough trading money to turn even a small holding back into cash.
- Reassuring signals: 42 token sales were recorded in the last 24 hours.
- Counts: concern=2; unknown=4; information=1; favorable=0
- Findings:
  - **Liquidity / reserves** — Very little trading money (heightened); Is there money available for trading?; value=459.3205025792432 | result=$459.32 | detail=2 returned pools · token-side reserve | supporting=Returned pools: 2; Pool used: frxUSD / USDC; Top-10 estimated dollar value: $346,988.719687; Reserve comparison: Top-10 estimated dollar value is 755.4x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Only $459.32 in reported trading reserves across 2 returned pools. You could struggle to sell even a small investment and get your money back.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=42 | result=42 sells in 24h | detail=40 buys · 19 sellers reported · $41.46 volume | supporting=Recorded token buys: 40; Sellers reported across pools: 19; 24h volume across returned pools: $41.4573978403; CoinGecko token-wide 24h volume: $41.4573978403; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 42 sales, 40 buys and $41.46 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=99.9341 | result=99.93% | detail=approximately 349,849.74 tokens · estimated at approximately $346,988.72 | supporting=Holder count: 147; Supply denominator: 350,080.44335759 tokens (data.attributes.normalized_total_supply); Current token price: $0.9918221444; Estimated top-10 token quantity: 349,849.74034541; Estimated top-10 dollar value: $346,988.719687; Returned token reserve: $459.320502579; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 349,849.74 tokens, estimated at approximately $346,988.72 using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Do not risk money on this token while these exit and market conditions remain.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### CAD Digital Inc (CADD)
- Address: `Az9eyxEaiZD9AX4j5nP19Cm79eyfNriTuddMSQmLNEBm`
- Selection bucket: stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Avoid this token for now**
- Why: There is no recent market activity showing that buyers and sellers can exchange this token. You may struggle to sell and get your money back. CoinGecko reports only 48 holders, with the 10 largest wallet groups holding 99.80% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
- Money consequence: With no recent market activity, there may be no buyer when you need to sell.
- Reassuring signals: $55,202.4 in trading reserves was reported.
- Counts: concern=2; unknown=4; information=1; favorable=0
- Findings:
  - **Selling activity** — No recent selling activity (heightened); Are people actually selling?; value=0 | result=0 sells in 24h | detail=0 buys · 0 sellers reported · $0 volume | supporting=Recorded token buys: 0; Sellers reported across pools: 0; 24h volume across returned pools: $0; CoinGecko token-wide 24h volume: $0; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: There is no recent market activity showing that buyers and sellers can exchange this token. You may struggle to sell and get your money back.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=55202.39948496172 | result=$55,202.4 | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: CADD / USDC; Top-10 estimated dollar value: $58,390.8437078; Reserve comparison: Top-10 estimated dollar value is 1.1x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $55,202.4 across 1 returned pool. The displayed price may not be available for a sale.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=99.7951 | result=99.80% | detail=approximately 82,827.96 tokens · estimated at approximately $58,390.84 | supporting=Holder count: 48; Supply denominator: 82,998.023043 tokens (data.attributes.normalized_total_supply); Current token price: $0.7049653721; Estimated top-10 token quantity: 82,827.96009378; Estimated top-10 dollar value: $58,390.8437078; Returned token reserve: $55,202.399485; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 48 holders, with the 10 largest wallet groups holding 99.80% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Do not risk money on this token while these exit and market conditions remain.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### Ponke (PONKE)
- Address: `5z3EqYQo9HiCEs3R84RCDMu2n7anpDMxRhdK8PSWmrRC`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Important control risks identified**
- Why: An active mint authority could create more tokens and reduce each token's share.
- Money consequence: More tokens can be created, reducing your share of the supply and potentially putting pressure on the token's value.
- Reassuring signals: 6,880 token sales were recorded in the last 24 hours. $529,263.08 in trading reserves was reported. The 10 largest wallet groups hold approximately 287.8 million tokens, estimated at approximately $4.01 million using the reported token price. If one of these large owners sells, the price could fall quickly.
- Counts: concern=1; unknown=1; information=3; favorable=2
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=529263.0794053604 | result=$529,263.08 | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: PONKE / SOL; Top-10 estimated dollar value: $4,006,636.36076; Reserve comparison: Top-10 estimated dollar value is 7.6x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $529,263.08 across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=6880 | result=6,880 sells in 24h | detail=8,584 buys · 951 sellers reported · $1.3 million volume | supporting=Recorded token buys: 8,584; Sellers reported across pools: 951; 24h volume across returned pools: $1,303,749.25893; CoinGecko token-wide 24h volume: $1,305,229.78329; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 6,880 sales, 8,584 buys and $1.3 million in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Mint authority** — More tokens can be created (concern); Can someone create more tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=51.8064 | result=51.81% | detail=approximately 287.8 million tokens · estimated at approximately $4.01 million | supporting=Holder count: 68,091; Supply denominator: 555,531,735.540476 tokens (data.attributes.normalized_total_supply); Current token price: $0.01392155155; Estimated top-10 token quantity: 287,800,993.04104114; Estimated top-10 dollar value: $4,006,636.36076; Returned token reserve: $529,263.079405; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 287.8 million tokens, estimated at approximately $4.01 million using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated at $0 | supporting=Developer address: Dpgnf4...XCYC8o; Supply denominator: 555,531,735.540476 tokens (data.attributes.normalized_total_supply); Current token price: $0.01392155155; Estimated token quantity: 0; Estimated dollar value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, estimated at approximately $0 using the reported token price. Other wallets or developer connections may not be included.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: The market may be active, but an authority can change how the token behaves. Treat that control as a material risk.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### KET (KET)
- Address: `9Pfync3ejPC9eHqVzq3nYQJAhyhjqpnB9UsaSfLxpump`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **No major concerns found**
- Why: CoinGecko recorded 251 sales, 301 buys and $23,871.75 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
- Money consequence: Recent buying and selling activity shows a functioning market at the time checked, but it does not guarantee the market will still be there when you sell.
- Reassuring signals: 251 token sales were recorded in the last 24 hours. $66,332.49 in trading reserves was reported. Minting and transfer-freezing authorities are disabled.
- Counts: concern=0; unknown=1; information=3; favorable=3
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=66332.49172528638 | result=$66,332.49 | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: KET / SOL; Top-10 estimated dollar value: $256,168.490431; Reserve comparison: Top-10 estimated dollar value is 3.9x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $66,332.49 across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=251 | result=251 sells in 24h | detail=301 buys · 114 sellers reported · $23,871.75 volume | supporting=Recorded token buys: 301; Sellers reported across pools: 114; 24h volume across returned pools: $23,871.7506666; CoinGecko token-wide 24h volume: $23,957.9428822; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 251 sales, 301 buys and $23,871.75 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=26.6423 | result=26.64% | detail=approximately 266.41 million tokens · estimated at approximately $256,168.49 | supporting=Holder count: 6,035; Supply denominator: 999,967,797.082761 tokens (data.attributes.normalized_total_supply); Current token price: $0.0009615413837; Estimated top-10 token quantity: 266,414,420.4021804; Estimated top-10 dollar value: $256,168.490431; Returned token reserve: $66,332.4917253; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 266.41 million tokens, estimated at approximately $256,168.49 using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated at $0 | supporting=Developer address: jtsmEH...C2VBF2; Supply denominator: 999,967,797.082761 tokens (data.attributes.normalized_total_supply); Current token price: $0.0009615413837; Estimated token quantity: 0; Estimated dollar value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, estimated at approximately $0 using the reported token price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: No major concerns were found in the available checks. That is a limited positive finding, not a promise of safety or profit.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Pudgy Penguins (PENGU)
- Address: `2zMMhcVQEXDtdE6vsFS7S7D5oUodfJHE8vd1gnBouauv`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **No major concerns found**
- Why: CoinGecko recorded 1,397 sales, 1,412 buys and $231,942.39 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
- Money consequence: Recent buying and selling activity shows a functioning market at the time checked, but it does not guarantee the market will still be there when you sell.
- Reassuring signals: 1,397 token sales were recorded in the last 24 hours. $2.18 million in trading reserves was reported. Minting and transfer-freezing authorities are disabled.
- Counts: concern=0; unknown=1; information=3; favorable=3
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=2181164.1398249413 | result=$2.18 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: PENGU / SOL; Top-10 estimated dollar value: $104,712,216.567; Reserve comparison: Top-10 estimated dollar value is 48.0x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $2.18 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=1397 | result=1,397 sells in 24h | detail=1,412 buys · 208 sellers reported · $231,942.39 volume | supporting=Recorded token buys: 1,412; Sellers reported across pools: 208; 24h volume across returned pools: $231,942.385153; CoinGecko token-wide 24h volume: $454,870.407169; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 1,397 sales, 1,412 buys and $231,942.39 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=42.837 | result=42.84% | detail=approximately 32.87 billion tokens · estimated at approximately $104.71 million | supporting=Holder count: 562,087; Supply denominator: 76,722,767,453.2198 tokens (data.attributes.normalized_total_supply); Current token price: $0.003186060694; Estimated top-10 token quantity: 32,865,731,893.93577; Estimated top-10 dollar value: $104,712,216.567; Returned token reserve: $2,181,164.13982; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 32.87 billion tokens, estimated at approximately $104.71 million using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated at $0 | supporting=Developer address: 3FmcW3...b8RVRo; Supply denominator: 76,722,767,453.2198 tokens (data.attributes.normalized_total_supply); Current token price: $0.003186060694; Estimated token quantity: 0; Estimated dollar value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, estimated at approximately $0 using the reported token price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: No major concerns were found in the available checks. That is a limited positive finding, not a promise of safety or profit.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### aura (aura)
- Address: `DtR4D9FtVoTX2569gaL837ZgrB6wNjj6tkmnX9Rdk9B2`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **No major concerns found**
- Why: CoinGecko recorded 101 sales, 109 buys and $13,293.91 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
- Money consequence: Recent buying and selling activity shows a functioning market at the time checked, but it does not guarantee the market will still be there when you sell.
- Reassuring signals: 101 token sales were recorded in the last 24 hours. $518,054.47 in trading reserves was reported. Minting and transfer-freezing authorities are disabled.
- Counts: concern=0; unknown=2; information=3; favorable=2
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=518054.4723533276 | result=$518,054.47 | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: aura / SOL; Top-10 estimated dollar value: $646,210.107191; Reserve comparison: Top-10 estimated dollar value is 1.2x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $518,054.47 across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=101 | result=101 sells in 24h | detail=109 buys · 57 sellers reported · $13,293.91 volume | supporting=Recorded token buys: 109; Sellers reported across pools: 57; 24h volume across returned pools: $13,293.9094526; CoinGecko token-wide 24h volume: $13,320.2502309; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 101 sales, 109 buys and $13,293.91 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=19.8772 | result=19.88% | detail=approximately 191.47 million tokens · estimated at approximately $646,210.11 | supporting=Holder count: 37,401; Supply denominator: 963,239,998.577527 tokens (data.attributes.normalized_total_supply); Current token price: $0.003375079682; Estimated top-10 token quantity: 191,465,140.9972522; Estimated top-10 dollar value: $646,210.107191; Returned token reserve: $518,054.472353; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 191.47 million tokens, estimated at approximately $646,210.11 using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: No major concerns were found in the available checks. That is a limited positive finding, not a promise of safety or profit.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.

### MORI COIN (MORI)
- Address: `8ZHE4ow1a2jjxuoMfyExuNamQNALv5ekZhsBn5nMDf5e`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **No major concerns found**
- Why: CoinGecko recorded 28 sales, 45 buys and $3,902.82 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
- Money consequence: Recent buying and selling activity shows a functioning market at the time checked, but it does not guarantee the market will still be there when you sell.
- Reassuring signals: 28 token sales were recorded in the last 24 hours. $94,951.03 in trading reserves was reported. Minting and transfer-freezing authorities are disabled.
- Counts: concern=0; unknown=1; information=3; favorable=3
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=94951.03146488761 | result=$94,951.03 | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: MORI / SOL; Top-10 estimated dollar value: $529,401.691724; Reserve comparison: Top-10 estimated dollar value is 5.6x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $94,951.03 across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=28 | result=28 sells in 24h | detail=45 buys · 23 sellers reported · $3,902.82 volume | supporting=Recorded token buys: 45; Sellers reported across pools: 23; 24h volume across returned pools: $3,902.82193164; CoinGecko token-wide 24h volume: $3,902.82193164; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 28 sales, 45 buys and $3,902.82 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=32.174 | result=32.17% | detail=approximately 320.77 million tokens · estimated at approximately $529,401.69 | supporting=Holder count: 20,284; Supply denominator: 996,988,682.022101 tokens (data.attributes.normalized_total_supply); Current token price: $0.001650403132; Estimated top-10 token quantity: 320,771,138.55379075; Estimated top-10 dollar value: $529,401.691724; Returned token reserve: $94,951.0314649; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 320.77 million tokens, estimated at approximately $529,401.69 using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated at $0 | supporting=Developer address: BrfjQc...guNRnL; Supply denominator: 996,988,682.022101 tokens (data.attributes.normalized_total_supply); Current token price: $0.001650403132; Estimated token quantity: 0; Estimated dollar value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, estimated at approximately $0 using the reported token price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: No major concerns were found in the available checks. That is a limited positive finding, not a promise of safety or profit.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### AU79 (AU79)
- Address: `AT13ipG8K4HDyEJm3H1ZVQV2Bw8sihewoLQReSMsYo3o`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **No major concerns found**
- Why: CoinGecko recorded 2,128 sales, 2,549 buys and $198,994.72 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
- Money consequence: Recent buying and selling activity shows a functioning market at the time checked, but it does not guarantee the market will still be there when you sell.
- Reassuring signals: 2,128 token sales were recorded in the last 24 hours. $83,201.32 in trading reserves was reported. Minting and transfer-freezing authorities are disabled.
- Counts: concern=0; unknown=1; information=3; favorable=3
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=83201.31769369896 | result=$83,201.32 | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: AU79 / SOL; Top-10 estimated dollar value: $189,928.330617; Reserve comparison: Top-10 estimated dollar value is 2.3x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $83,201.32 across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=2128 | result=2,128 sells in 24h | detail=2,549 buys · 1,034 sellers reported · $198,994.72 volume | supporting=Recorded token buys: 2,549; Sellers reported across pools: 1,034; 24h volume across returned pools: $198,994.720017; CoinGecko token-wide 24h volume: $199,124.968192; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 2,128 sales, 2,549 buys and $198,994.72 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=15.6674 | result=15.67% | detail=approximately 156.65 million tokens · estimated at approximately $189,928.33 | supporting=Holder count: 9,269; Supply denominator: 999,845,518.501018 tokens (data.attributes.normalized_total_supply); Current token price: $0.001212439049; Estimated top-10 token quantity: 156,649,796.76562852; Estimated top-10 dollar value: $189,928.330617; Returned token reserve: $83,201.3176937; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 156.65 million tokens, estimated at approximately $189,928.33 using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated at $0 | supporting=Developer address: DcfnSG...NiPjMZ; Supply denominator: 999,845,518.501018 tokens (data.attributes.normalized_total_supply); Current token price: $0.001212439049; Estimated token quantity: 0; Estimated dollar value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, estimated at approximately $0 using the reported token price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: No major concerns were found in the available checks. That is a limited positive finding, not a promise of safety or profit.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### OFFICIAL TRUMP (TRUMP)
- Address: `6p6xgHyF7AeE6TZkSmFsko444wqoP15icUSqi2jfGiPN`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **High risk — proceed with caution**
- Why: The 10 largest wallet groups hold approximately 876.25 million tokens, estimated at approximately $647.77 million using the reported token price. If one of these large owners sells, the price could fall quickly.
- Money consequence: A sudden fall could leave you unable to recover what you put in.
- Reassuring signals: 5,006 token sales were recorded in the last 24 hours. $4.27 million in trading reserves was reported. Minting and transfer-freezing authorities are disabled.
- Counts: concern=1; unknown=1; information=2; favorable=3
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=4270060.28529026 | result=$4.27 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: TRUMP / USDC; Top-10 estimated dollar value: $647,770,573.745; Reserve comparison: Top-10 estimated dollar value is 151.7x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $4.27 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=5006 | result=5,006 sells in 24h | detail=4,612 buys · 819 sellers reported · $1.11 million volume | supporting=Recorded token buys: 4,612; Sellers reported across pools: 819; 24h volume across returned pools: $1,106,036.62324; CoinGecko token-wide 24h volume: $1,321,610.76919; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 5,006 sales, 4,612 buys and $1.11 million in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=87.6249 | result=87.62% | detail=approximately 876.25 million tokens · estimated at approximately $647.77 million | supporting=Holder count: 694,292; Supply denominator: 999,998,683.489891 tokens (data.attributes.normalized_total_supply); Current token price: $0.7392549681; Estimated top-10 token quantity: 876,247,846.4093335; Estimated top-10 dollar value: $647,770,573.745; Returned token reserve: $4,270,060.28529; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 876.25 million tokens, estimated at approximately $647.77 million using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated at $0 | supporting=Developer address: GH7uSB...s3EoDE; Supply denominator: 999,998,683.489891 tokens (data.attributes.normalized_total_supply); Current token price: $0.7392549681; Estimated token quantity: 0; Estimated dollar value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, estimated at approximately $0 using the reported token price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: Only proceed if you are prepared to lose the money and accept that selling or value can be difficult.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### crow with knife (CAW)
- Address: `CAW777xcHVTQZ4CRwVQGB8CV1BVKPm5bNVxFJHWFKiH8`
- Selection bucket: solana-meme-coins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Important control risks identified**
- Why: An active mint authority could create more tokens and reduce each token's share.
- Money consequence: More tokens can be created, reducing your share of the supply and potentially putting pressure on the token's value.
- Reassuring signals: 40 token sales were recorded in the last 24 hours. $12,006.28 in trading reserves was reported. The 10 largest wallet groups hold approximately 10.86 trillion tokens, estimated at approximately $43,397.33 using the reported token price. If one of these large owners sells, the price could fall quickly.
- Counts: concern=1; unknown=1; information=3; favorable=2
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=12006.276193091975 | result=$12,006.28 | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: CAW / SOL; Top-10 estimated dollar value: $43,397.3257165; Reserve comparison: Top-10 estimated dollar value is 3.6x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $12,006.28 across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=40 | result=40 sells in 24h | detail=43 buys · 17 sellers reported · $86.02 volume | supporting=Recorded token buys: 43; Sellers reported across pools: 17; 24h volume across returned pools: $86.020311943; CoinGecko token-wide 24h volume: $86.020311943; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 40 sales, 43 buys and $86.02 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Mint authority** — More tokens can be created (concern); Can someone create more tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=59.639 | result=59.64% | detail=approximately 10.86 trillion tokens · estimated at approximately $43,397.33 | supporting=Holder count: 793; Supply denominator: 18,209,097,800,646.1 tokens (data.attributes.normalized_total_supply); Current token price: $0.000000003996172128; Estimated top-10 token quantity: 10,859,723,837,327.328; Estimated top-10 dollar value: $43,397.3257165; Returned token reserve: $12,006.2761931; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 10.86 trillion tokens, estimated at approximately $43,397.33 using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated at $0 | supporting=Developer address: 4ijqGF...3VfKZK; Supply denominator: 18,209,097,800,646.1 tokens (data.attributes.normalized_total_supply); Current token price: $0.000000003996172128; Estimated token quantity: 0; Estimated dollar value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, estimated at approximately $0 using the reported token price. Other wallets or developer connections may not be included.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: The market may be active, but an authority can change how the token behaves. Treat that control as a material risk.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Coinbase Wrapped BTC (cbBTC)
- Address: `cbbtcf3aa214zXHbiAZQwf4122FBYbraNdFqgw4iMij`
- Selection bucket: wrapped-tokens
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **No major concerns found**
- Why: Several important checks were not verified, so the report cannot establish that this token is safe to buy or easy to sell.
- Money consequence: Recent buying and selling activity shows a functioning market at the time checked, but it does not guarantee the market will still be there when you sell.
- Reassuring signals: 32,463 token sales were recorded in the last 24 hours. $8.11 million in trading reserves was reported. The 10 largest wallet groups hold approximately 2,032.8 tokens, estimated at approximately $96.56 million using the reported token price. If one of these large owners sells, the price could fall quickly.
- Counts: concern=0; unknown=4; information=3; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=8112552.423980392 | result=$8.11 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: cbBTC / USDC; Top-10 estimated dollar value: $96,558,853.2629; Reserve comparison: Top-10 estimated dollar value is 11.9x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $8.11 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=32463 | result=32,463 sells in 24h | detail=34,960 buys · 6,165 sellers reported · $16.28 million volume | supporting=Recorded token buys: 34,960; Sellers reported across pools: 6,165; 24h volume across returned pools: $16,278,616.8975; CoinGecko token-wide 24h volume: $32,322,517.4282; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 32,463 sales, 34,960 buys and $16.28 million in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=57.7626 | result=57.76% | detail=approximately 2,032.8 tokens · estimated at approximately $96.56 million | supporting=Holder count: 87,630; Supply denominator: 3,519.23852912 tokens (data.attributes.normalized_total_supply); Current token price: $47,500.3338829; Estimated top-10 token quantity: 2,032.80367462; Estimated top-10 dollar value: $96,558,853.2629; Returned token reserve: $8,112,552.42398; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 2,032.8 tokens, estimated at approximately $96.56 million using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: No major concerns were found in the available checks. That is a limited positive finding, not a promise of safety or profit.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### Wrapped Ethereum (Sollet) (ETH)
- Address: `2FPyTwcZLUg1MDrwsyoP4D6s1tM7hAkHYRjkNb5w6Pxk`
- Selection bucket: wrapped-tokens
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **High risk — proceed with caution**
- Why: The 10 largest wallet groups hold approximately 482,907.76 tokens, estimated at approximately $51.77 million using the reported token price. If one of these large owners sells, the price could fall quickly. An active mint authority could create more tokens and reduce each token's share.
- Money consequence: A sudden fall could leave you unable to recover what you put in.
- Reassuring signals: 1,942 token sales were recorded in the last 24 hours. $145,480.61 in trading reserves was reported.
- Counts: concern=2; unknown=1; information=2; favorable=2
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=145480.60683812556 | result=$145,480.61 | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: RAY / ETH; Top-10 estimated dollar value: $51,765,617.6473; Reserve comparison: Top-10 estimated dollar value is 355.8x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $145,480.61 across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=1942 | result=1,942 sells in 24h | detail=752 buys · 115 sellers reported · $5,443.75 volume | supporting=Recorded token buys: 752; Sellers reported across pools: 115; 24h volume across returned pools: $5,443.75427718; CoinGecko token-wide 24h volume: $5,892.53625409; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 1,942 sales, 752 buys and $5,443.75 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=99.8776 | result=99.88% | detail=approximately 482,907.76 tokens · estimated at approximately $51.77 million | supporting=Holder count: 13,594; Supply denominator: 483,499.562585 tokens (data.attributes.normalized_total_supply); Current token price: $107.195663498; Estimated top-10 token quantity: 482,907.7591204; Estimated top-10 dollar value: $51,765,617.6473; Returned token reserve: $145,480.606838; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 482,907.76 tokens, estimated at approximately $51.77 million using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Mint authority** — More tokens can be created (concern); Can someone create more tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated at $0 | supporting=Developer address: 7kJKF7...QY8kFp; Supply denominator: 483,499.562585 tokens (data.attributes.normalized_total_supply); Current token price: $107.195663498; Estimated token quantity: 0; Estimated dollar value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, estimated at approximately $0 using the reported token price. Other wallets or developer connections may not be included.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: If you proceed, treat this as money you could lose: the token has both control or ownership concerns and a weaker market signal.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### OKX Wrapped BTC (xBTC)
- Address: `CtzPWv73Sn1dMGVU3ZtLv9yWSyUAanBni19YWDaznnkn`
- Selection bucket: wrapped-tokens
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **High risk — proceed with caution**
- Why: The 10 largest wallet groups hold approximately 254.05 tokens, estimated at approximately $12.09 million using the reported token price. If one of these large owners sells, the price could fall quickly.
- Money consequence: A sudden fall could leave you unable to recover what you put in.
- Reassuring signals: 162 token sales were recorded in the last 24 hours. $214,411.24 in trading reserves was reported.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=214411.23562592946 | result=$214,411.24 | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: xBTC / USDG; Top-10 estimated dollar value: $12,085,748.5877; Reserve comparison: Top-10 estimated dollar value is 56.4x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $214,411.24 across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=162 | result=162 sells in 24h | detail=195 buys · 37 sellers reported · $51,996.7 volume | supporting=Recorded token buys: 195; Sellers reported across pools: 37; 24h volume across returned pools: $51,996.6996621; CoinGecko token-wide 24h volume: $74,406.4780326; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 162 sales, 195 buys and $51,996.7 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=89.8936 | result=89.89% | detail=approximately 254.05 tokens · estimated at approximately $12.09 million | supporting=Holder count: 4,340; Supply denominator: 282.61735946 tokens (data.attributes.normalized_total_supply); Current token price: $47,571.4016962; Estimated top-10 token quantity: 254.05491864; Estimated top-10 dollar value: $12,085,748.5877; Returned token reserve: $214,411.235626; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 254.05 tokens, estimated at approximately $12.09 million using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Only proceed if you are prepared to lose the money and accept that selling or value can be difficult.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### Magic USDC Generator (MUG)
- Address: `GjYWU3CfPKzURV4B8vGMdpGkNd5PKiwARYizJjeLc3LF`
- Selection bucket: token-2022
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **High risk — proceed with caution**
- Why: Only $1,088.09 in reported trading reserves across 1 returned pool. You could struggle to sell even a small investment and get your money back. The 10 largest wallet groups hold approximately 655.52 million tokens, estimated at approximately $1,522.68 using the reported token price. If one of these large owners sells, the price could fall quickly.
- Money consequence: The token may not have enough trading money to absorb your sale, so getting your initial money back could be difficult.
- Reassuring signals: 2 token sales were recorded in the last 24 hours. Minting and transfer-freezing authorities are disabled.
- Counts: concern=2; unknown=1; information=1; favorable=3
- Findings:
  - **Liquidity / reserves** — Thin trading market (concern); Is there money available for trading?; value=1088.0945513597264 | result=$1,088.09 | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: MUG / SOL; Top-10 estimated dollar value: $1,522.68318342; Reserve comparison: Top-10 estimated dollar value is 1.4x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Only $1,088.09 in reported trading reserves across 1 returned pool. You could struggle to sell even a small investment and get your money back.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=2 | result=2 sells in 24h | detail=0 buys · 2 sellers reported · $2.14 volume | supporting=Recorded token buys: 0; Sellers reported across pools: 2; 24h volume across returned pools: $2.1409380752; CoinGecko token-wide 24h volume: $2.1409380752; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 2 sales, 0 buys and $2.14 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Supply is concentrated (concern); Do a few wallets control a large share?; value=68.7337 | result=68.73% | detail=approximately 655.52 million tokens · estimated at approximately $1,522.68 | supporting=Holder count: 3,024; Supply denominator: 953,707,084.464586 tokens (data.attributes.normalized_total_supply); Current token price: $0.000002322869543; Estimated top-10 token quantity: 655,518,166.3146352; Estimated top-10 dollar value: $1,522.68318342; Returned token reserve: $1,088.09455136; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 655.52 million tokens, estimated at approximately $1,522.68 using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated at $0 | supporting=Developer address: Cm1du9...yRVgV4; Supply denominator: 953,707,084.464586 tokens (data.attributes.normalized_total_supply); Current token price: $0.000002322869543; Estimated token quantity: 0; Estimated dollar value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, estimated at approximately $0 using the reported token price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: Only proceed if you are prepared to lose the money and accept that selling or value can be difficult.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Jetcat (JETCAT)
- Address: `FotrwPuTNxP2Rx7DEWVcM3wVNaG1Fs3JV6nW5aYQ9AFF`
- Selection bucket: token-2022
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **High risk — proceed with caution**
- Why: Only $2,720.74 in reported trading reserves across 0 returned pools. You could struggle to sell even a small investment and get your money back. The 10 largest wallet groups hold approximately 744.1 million tokens; the estimated dollar value is unavailable because the current token price was not reported. If one of these large owners sells, the price could fall quickly.
- Money consequence: The token may not have enough trading money to absorb your sale, so getting your initial money back could be difficult.
- Reassuring signals: Minting and transfer-freezing authorities are disabled.
- Counts: concern=2; unknown=2; information=0; favorable=3
- Findings:
  - **Liquidity / reserves** — Thin trading market (concern); Is there money available for trading?; value=2720.737659867442 | result=$2,720.74 | detail=0 returned pools · token-side reserve | supporting=Returned pools: 0; Pool used: Not reported; Top-10 estimated dollar value: Not available; Reserve comparison: Not available; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Only $2,720.74 in reported trading reserves across 0 returned pools. You could struggle to sell even a small investment and get your money back.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Supply is concentrated (concern); Do a few wallets control a large share?; value=74.5547 | result=74.55% | detail=approximately 744.1 million tokens · estimated dollar value unavailable | supporting=Holder count: 2,384; Supply denominator: 998,064,606.505428 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 744,104,073.1863023; Estimated top-10 dollar value: Not available; Returned token reserve: $2,720.73765987; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 744.1 million tokens; the estimated dollar value is unavailable because the current token price was not reported. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated dollar value unavailable | supporting=Developer address: GWcvon...XC1FzE; Supply denominator: 998,064,606.505428 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated token quantity: 0; Estimated dollar value: Not available; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens; the estimated dollar value is unavailable because the current token price was not reported. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: Only proceed if you are prepared to lose the money and accept that selling or value can be difficult.
- Unanswered:
  - Selling activity: CoinGecko did not provide enough pool activity to confirm recent sales.
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### tappycoin (tappy)
- Address: `3EH7ZAVLSHUWdWsmaLNqEsDwHJxz8eQDaJXPwgvSpump`
- Selection bucket: token-2022
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Avoid this token for now**
- Why: Only $2,927.85 in reported trading reserves across 1 returned pool. You could struggle to sell even a small investment and get your money back. The 10 largest wallet groups hold approximately 931.57 million tokens, estimated at approximately $2,545.25 using the reported token price. If one of these large owners sells, the price could fall quickly.
- Money consequence: The token may not have enough trading money to absorb your sale, so getting your initial money back could be difficult.
- Reassuring signals: 2 token sales were recorded in the last 24 hours. Minting and transfer-freezing authorities are disabled.
- Counts: concern=2; unknown=1; information=1; favorable=3
- Findings:
  - **Liquidity / reserves** — Thin trading market (concern); Is there money available for trading?; value=2927.847019240759 | result=$2,927.85 | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: tappy / SOL; Top-10 estimated dollar value: $2,545.24770336; Reserve comparison: Top-10 estimated dollar value is 0.9x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Only $2,927.85 in reported trading reserves across 1 returned pool. You could struggle to sell even a small investment and get your money back.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=2 | result=2 sells in 24h | detail=2 buys · 2 sellers reported · $168.9 volume | supporting=Recorded token buys: 2; Sellers reported across pools: 2; 24h volume across returned pools: $168.895287139; CoinGecko token-wide 24h volume: $168.895287139; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 2 sales, 2 buys and $168.9 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=95.4588 | result=95.46% | detail=approximately 931.57 million tokens · estimated at approximately $2,545.25 | supporting=Holder count: 181; Supply denominator: 975,890,831.984587 tokens (data.attributes.normalized_total_supply); Current token price: $0.000002732202256; Estimated top-10 token quantity: 931,573,677.5225029; Estimated top-10 dollar value: $2,545.24770336; Returned token reserve: $2,927.84701924; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 931.57 million tokens, estimated at approximately $2,545.25 using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated at $0 | supporting=Developer address: FfxsMW...UjZk59; Supply denominator: 975,890,831.984587 tokens (data.attributes.normalized_total_supply); Current token price: $0.000002732202256; Estimated token quantity: 0; Estimated dollar value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, estimated at approximately $0 using the reported token price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: Do not risk money on this token while these exit and market conditions remain.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Polymarket PreStocks (POLYMARKET)
- Address: `Pre8AREmFPtoJFT8mQSXQLh56cwJmM7CFDRuoGBZiUP`
- Selection bucket: token-2022
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **No major concerns found**
- Why: Several important checks were not verified, so the report cannot establish that this token is safe to buy or easy to sell.
- Money consequence: Recent buying and selling activity shows a functioning market at the time checked, but it does not guarantee the market will still be there when you sell.
- Reassuring signals: 76 token sales were recorded in the last 24 hours. $225,931.27 in trading reserves was reported. The 10 largest wallet groups hold approximately 3,549.34 tokens, estimated at approximately $311,068.42 using the reported token price. If one of these large owners sells, the price could fall quickly.
- Counts: concern=0; unknown=4; information=3; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=225931.26629050382 | result=$225,931.27 | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: POLYMARKET / SOL; Top-10 estimated dollar value: $311,068.422458; Reserve comparison: Top-10 estimated dollar value is 1.4x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $225,931.27 across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=76 | result=76 sells in 24h | detail=98 buys · 63 sellers reported · $5,536.15 volume | supporting=Recorded token buys: 98; Sellers reported across pools: 63; 24h volume across returned pools: $5,536.15238469; CoinGecko token-wide 24h volume: $5,899.13749607; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 76 sales, 98 buys and $5,536.15 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=73.7204 | result=73.72% | detail=approximately 3,549.34 tokens · estimated at approximately $311,068.42 | supporting=Holder count: 31,038; Supply denominator: 4,814.59900346 tokens (data.attributes.normalized_total_supply); Current token price: $87.6411610042; Estimated top-10 token quantity: 3,549.34164374; Estimated top-10 dollar value: $311,068.422458; Returned token reserve: $225,931.266291; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 3,549.34 tokens, estimated at approximately $311,068.42 using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: No major concerns were found in the available checks. That is a limited positive finding, not a promise of safety or profit.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### PayPal USD (PYUSD)
- Address: `2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo`
- Selection bucket: solana-ecosystem
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **High risk — proceed with caution**
- Why: The 10 largest wallet groups hold approximately 568.28 million tokens, estimated at approximately $567.78 million using the reported token price. If one of these large owners sells, the price could fall quickly.
- Money consequence: A sudden fall could leave you unable to recover what you put in.
- Reassuring signals: 1,307 token sales were recorded in the last 24 hours. $15.3 million in trading reserves was reported.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=15301123.126310216 | result=$15.3 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: PYUSD / USDC; Top-10 estimated dollar value: $567,776,848.999; Reserve comparison: Top-10 estimated dollar value is 37.1x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $15.3 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=1307 | result=1,307 sells in 24h | detail=492 buys · 395 sellers reported · $3.36 million volume | supporting=Recorded token buys: 492; Sellers reported across pools: 395; 24h volume across returned pools: $3,355,723.73668; CoinGecko token-wide 24h volume: $6,893,602.86248; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 1,307 sales, 492 buys and $3.36 million in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=83.0002 | result=83% | detail=approximately 568.28 million tokens · estimated at approximately $567.78 million | supporting=Holder count: 59,303; Supply denominator: 684,674,859.175076 tokens (data.attributes.normalized_total_supply); Current token price: $0.9991119657; Estimated top-10 token quantity: 568,281,502.4650315; Estimated top-10 dollar value: $567,776,848.999; Returned token reserve: $15,301,123.1263; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 568.28 million tokens, estimated at approximately $567.78 million using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Only proceed if you are prepared to lose the money and accept that selling or value can be difficult.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### SPX6900 (Wormhole) (SPX)
- Address: `J3NKxxXZcnNiMjKw9hYb2K4LUxgwB6t1FtPtQVsv3KFr`
- Selection bucket: solana-ecosystem
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Important control risks identified**
- Why: An active mint authority could create more tokens and reduce each token's share.
- Money consequence: More tokens can be created, reducing your share of the supply and potentially putting pressure on the token's value.
- Reassuring signals: 2,069 token sales were recorded in the last 24 hours. $2.08 million in trading reserves was reported. The 10 largest wallet groups hold approximately 13.19 million tokens, estimated at approximately $3.11 million using the reported token price. If one of these large owners sells, the price could fall quickly.
- Counts: concern=1; unknown=2; information=3; favorable=1
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=2083321.859614054 | result=$2.08 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: SPX / SOL; Top-10 estimated dollar value: $3,111,486.78293; Reserve comparison: Top-10 estimated dollar value is 1.5x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $2.08 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=2069 | result=2,069 sells in 24h | detail=2,537 buys · 256 sellers reported · $203,742.29 volume | supporting=Recorded token buys: 2,537; Sellers reported across pools: 256; 24h volume across returned pools: $203,742.287171; CoinGecko token-wide 24h volume: $217,238.599217; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 2,069 sales, 2,537 buys and $203,742.29 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Mint authority** — More tokens can be created (concern); Can someone create more tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=17.0768 | result=17.08% | detail=approximately 13.19 million tokens · estimated at approximately $3.11 million | supporting=Holder count: 78,202; Supply denominator: 77,266,837.0194236 tokens (data.attributes.normalized_total_supply); Current token price: $0.2358133207; Estimated top-10 token quantity: 13,194,703.22413293; Estimated top-10 dollar value: $3,111,486.78293; Returned token reserve: $2,083,321.85961; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 13.19 million tokens, estimated at approximately $3.11 million using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: The market may be active, but an authority can change how the token behaves. Treat that control as a material risk.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.

### OpenUSD (OUSD)
- Address: `ousd2mJsPEckLHcSCDxyKD7NDGARZcfLbDZkKiatYHB`
- Selection bucket: solana-ecosystem
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **No major concerns found**
- Why: Several important checks were not verified, so the report cannot establish that this token is safe to buy or easy to sell.
- Money consequence: Recent buying and selling activity shows a functioning market at the time checked, but it does not guarantee the market will still be there when you sell.
- Reassuring signals: 7 token sales were recorded in the last 24 hours. $7.71 million in trading reserves was reported. The 10 largest wallet groups hold approximately 144.88 million tokens, estimated at approximately $144.75 million using the reported token price. If one of these large owners sells, the price could fall quickly.
- Counts: concern=0; unknown=4; information=3; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=7707962.263095983 | result=$7.71 million | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: OUSD / USDC; Top-10 estimated dollar value: $144,754,740.2; Reserve comparison: Top-10 estimated dollar value is 18.8x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $7.71 million across 1 returned pool. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=7 | result=7 sells in 24h | detail=13 buys · 6 sellers reported · $4,308.03 volume | supporting=Recorded token buys: 13; Sellers reported across pools: 6; 24h volume across returned pools: $4,308.03032528; CoinGecko token-wide 24h volume: $4,308.03032528; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 7 sales, 13 buys and $4,308.03 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=69.2883 | result=69.29% | detail=approximately 144.88 million tokens · estimated at approximately $144.75 million | supporting=Holder count: 20,870; Supply denominator: 209,101,907.676219 tokens (data.attributes.normalized_total_supply); Current token price: $0.999113652; Estimated top-10 token quantity: 144,883,157.09642166; Estimated top-10 dollar value: $144,754,740.2; Returned token reserve: $7,707,962.2631; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 144.88 million tokens, estimated at approximately $144.75 million using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: No major concerns were found in the available checks. That is a limited positive finding, not a promise of safety or profit.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### SolvBTC (SolvBTC)
- Address: `SoLvHDFVstC74Jr9eNLTDoG4goSUsn1RENmjNtFKZvW`
- Selection bucket: solana-ecosystem
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Avoid this token for now**
- Why: Only $2,700.89 in reported trading reserves across 0 returned pools. You could struggle to sell even a small investment and get your money back. CoinGecko reports only 39 holders, with the 10 largest wallet groups holding 99.99% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
- Money consequence: The token may not have enough trading money to absorb your sale, so getting your initial money back could be difficult.
- Reassuring signals: None identified.
- Counts: concern=2; unknown=5; information=0; favorable=0
- Findings:
  - **Liquidity / reserves** — Thin trading market (concern); Is there money available for trading?; value=2700.8921844172255 | result=$2,700.89 | detail=0 returned pools · token-side reserve | supporting=Returned pools: 0; Pool used: Not reported; Top-10 estimated dollar value: Not available; Reserve comparison: Not available; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Only $2,700.89 in reported trading reserves across 0 returned pools. You could struggle to sell even a small investment and get your money back.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=99.9854 | result=99.99% | detail=approximately 4.82 tokens · estimated dollar value unavailable | supporting=Holder count: 39; Supply denominator: 4.82284019 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 4.82213606; Estimated top-10 dollar value: Not available; Returned token reserve: $2,700.89218442; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 39 holders, with the 10 largest wallet groups holding 99.99% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Do not risk money on this token while these exit and market conditions remain.
- Unanswered:
  - Selling activity: CoinGecko did not provide enough pool activity to confirm recent sales.
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### Aurora Innovation (Ondo Tokenized) (AURon)
- Address: `eGbh3V9R5ujWYwKJZAyM4Eg3sfzLhwKyr4bGbTsondo`
- Selection bucket: random_inventory
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Avoid this token for now**
- Why: CoinGecko reports only 10 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
- Money consequence: A sudden fall could leave you unable to recover what you put in.
- Reassuring signals: None identified.
- Counts: concern=1; unknown=6; information=0; favorable=0
- Findings:
  - **Liquidity / reserves** — Not verified; Is there money available for trading?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report trading reserves.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=99.9999 | result=100% | detail=approximately 199.03 tokens · estimated dollar value unavailable | supporting=Holder count: 10; Supply denominator: 199.028567 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 199.02836797; Estimated top-10 dollar value: Not available; Returned token reserve: Not reported; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 10 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Do not risk money on this token while these exit and market conditions remain.
- Unanswered:
  - Liquidity / reserves: CoinGecko did not report trading reserves.
  - Selling activity: CoinGecko did not provide enough pool activity to confirm recent sales.
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### Innovosens (ISENS)
- Address: `32UQH1VjtbvC4rNREPX2YuUEuNA5HUrELQS4auhupump`
- Selection bucket: random_inventory
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **High risk — proceed with caution**
- Why: Only $4,864.36 in reported trading reserves across 0 returned pools. You could struggle to sell even a small investment and get your money back. The 10 largest wallet groups hold approximately 644.54 million tokens; the estimated dollar value is unavailable because the current token price was not reported. If one of these large owners sells, the price could fall quickly.
- Money consequence: The token may not have enough trading money to absorb your sale, so getting your initial money back could be difficult.
- Reassuring signals: Minting and transfer-freezing authorities are disabled.
- Counts: concern=2; unknown=2; information=0; favorable=3
- Findings:
  - **Liquidity / reserves** — Thin trading market (concern); Is there money available for trading?; value=4864.361781631693 | result=$4,864.36 | detail=0 returned pools · token-side reserve | supporting=Returned pools: 0; Pool used: Not reported; Top-10 estimated dollar value: Not available; Reserve comparison: Not available; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Only $4,864.36 in reported trading reserves across 0 returned pools. You could struggle to sell even a small investment and get your money back.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Supply is concentrated (concern); Do a few wallets control a large share?; value=65.1055 | result=65.11% | detail=approximately 644.54 million tokens · estimated dollar value unavailable | supporting=Holder count: 141; Supply denominator: 989,991,414.660645 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 644,538,860.4718863; Estimated top-10 dollar value: Not available; Returned token reserve: $4,864.36178163; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 644.54 million tokens; the estimated dollar value is unavailable because the current token price was not reported. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated dollar value unavailable | supporting=Developer address: 8XJdB8...pxGc1k; Supply denominator: 989,991,414.660645 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated token quantity: 0; Estimated dollar value: Not available; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens; the estimated dollar value is unavailable because the current token price was not reported. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: Only proceed if you are prepared to lose the money and accept that selling or value can be difficult.
- Unanswered:
  - Selling activity: CoinGecko did not provide enough pool activity to confirm recent sales.
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### Triad (TRD)
- Address: `t3DohmswhKk94PPbPYwA6ZKACyY3y5kbcqeQerAJjmV`
- Selection bucket: random_inventory
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **High risk — proceed with caution**
- Why: Only $3,250.23 in reported trading reserves across 3 returned pools. You could struggle to sell even a small investment and get your money back. The 10 largest wallet groups hold approximately 7.02 million tokens, estimated at approximately $4,849.52 using the reported token price. If one of these large owners sells, the price could fall quickly.
- Money consequence: The token may not have enough trading money to absorb your sale, so getting your initial money back could be difficult.
- Reassuring signals: 35 token sales were recorded in the last 24 hours.
- Counts: concern=2; unknown=4; information=1; favorable=0
- Findings:
  - **Liquidity / reserves** — Thin trading market (concern); Is there money available for trading?; value=3250.230619773739 | result=$3,250.23 | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: TRD / SOL; Top-10 estimated dollar value: $4,849.51719619; Reserve comparison: Top-10 estimated dollar value is 1.5x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Only $3,250.23 in reported trading reserves across 3 returned pools. You could struggle to sell even a small investment and get your money back.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=35 | result=35 sells in 24h | detail=42 buys · 24 sellers reported · $3.2 volume | supporting=Recorded token buys: 42; Sellers reported across pools: 24; 24h volume across returned pools: $3.1952384414; CoinGecko token-wide 24h volume: $3.3107329852; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 35 sales, 42 buys and $3.2 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Supply is concentrated (concern); Do a few wallets control a large share?; value=57.9546 | result=57.95% | detail=approximately 7.02 million tokens · estimated at approximately $4,849.52 | supporting=Holder count: 4,154; Supply denominator: 12,117,862.085267 tokens (data.attributes.normalized_total_supply); Current token price: $0.0006905332346; Estimated top-10 token quantity: 7,022,858.50006815; Estimated top-10 dollar value: $4,849.51719619; Returned token reserve: $3,250.23061977; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 7.02 million tokens, estimated at approximately $4,849.52 using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Only proceed if you are prepared to lose the money and accept that selling or value can be difficult.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### Distribute.ai (DIS)
- Address: `2AEU9yWk3dEGnVwRaKv4div5TarC4dn7axFLyz6zG4Pf`
- Selection bucket: random_inventory
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Avoid this token for now**
- Why: There is no recent market activity showing that buyers and sellers can exchange this token. You may struggle to sell and get your money back. The 10 largest wallet groups hold approximately 906.02 million tokens, estimated at approximately $185,125.14 using the reported token price. If one of these large owners sells, the price could fall quickly.
- Money consequence: With no recent market activity, there may be no buyer when you need to sell.
- Reassuring signals: $133,686.71 in trading reserves was reported.
- Counts: concern=2; unknown=4; information=1; favorable=0
- Findings:
  - **Selling activity** — No recent selling activity (heightened); Are people actually selling?; value=0 | result=0 sells in 24h | detail=0 buys · 0 sellers reported · $0 volume | supporting=Recorded token buys: 0; Sellers reported across pools: 0; 24h volume across returned pools: $0; CoinGecko token-wide 24h volume: $0; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: There is no recent market activity showing that buyers and sellers can exchange this token. You may struggle to sell and get your money back.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=133686.71111341804 | result=$133,686.71 | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: DIS / SOL; Top-10 estimated dollar value: $185,125.136973; Reserve comparison: Top-10 estimated dollar value is 1.4x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $133,686.71 across 1 returned pool. The displayed price may not be available for a sale.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=90.6081 | result=90.61% | detail=approximately 906.02 million tokens · estimated at approximately $185,125.14 | supporting=Holder count: 4,834; Supply denominator: 999,933,055.467888 tokens (data.attributes.normalized_total_supply); Current token price: $0.0002043277929; Estimated top-10 token quantity: 906,020,342.8313993; Estimated top-10 dollar value: $185,125.136973; Returned token reserve: $133,686.711113; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 906.02 million tokens, estimated at approximately $185,125.14 using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Do not risk money on this token while these exit and market conditions remain.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### FalconX (FALX)
- Address: `Afo4NumBNHDXc7m7p6qjZ1pF3LbqYfG5k1CNrGve8rVu`
- Selection bucket: random_inventory
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **High risk — proceed with caution**
- Why: The 10 largest wallet groups hold approximately 8.64 billion tokens, estimated at approximately $63,798.6 using the reported token price. If one of these large owners sells, the price could fall quickly.
- Money consequence: A sudden fall could leave you unable to recover what you put in.
- Reassuring signals: 5 token sales were recorded in the last 24 hours. $59,485.67 in trading reserves was reported. Minting and transfer-freezing authorities are disabled.
- Counts: concern=1; unknown=1; information=2; favorable=3
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=59485.669246059064 | result=$59,485.67 | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: FALX / SOL; Top-10 estimated dollar value: $63,798.5986506; Reserve comparison: Top-10 estimated dollar value is 1.1x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $59,485.67 across 1 returned pool. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=5 | result=5 sells in 24h | detail=2 buys · 2 sellers reported · $2.58 volume | supporting=Recorded token buys: 2; Sellers reported across pools: 2; 24h volume across returned pools: $2.5835903622; CoinGecko token-wide 24h volume: $2.5835903622; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 5 sales, 2 buys and $2.58 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=86.6608 | result=86.66% | detail=approximately 8.64 billion tokens · estimated at approximately $63,798.6 | supporting=Holder count: 6,470; Supply denominator: 9,974,126,481.47899 tokens (data.attributes.normalized_total_supply); Current token price: $0.000007380972282; Estimated top-10 token quantity: 8,643,657,801.861544; Estimated top-10 dollar value: $63,798.5986506; Returned token reserve: $59,485.6692461; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 8.64 billion tokens, estimated at approximately $63,798.6 using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated at $0 | supporting=Developer address: 4ocpkd...5UgFge; Supply denominator: 9,974,126,481.47899 tokens (data.attributes.normalized_total_supply); Current token price: $0.000007380972282; Estimated token quantity: 0; Estimated dollar value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, estimated at approximately $0 using the reported token price. Other wallets or developer connections may not be included.
  - **Mint authority** — Disabled; Can someone create more tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The mint authority is disabled.
  - **Freeze authority** — Disabled; Can someone freeze my tokens?; value=no | result=No; basis: CoinGecko-reported security indicator; explanation: The freeze authority is disabled.
- Bottom line: Only proceed if you are prepared to lose the money and accept that selling or value can be difficult.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### W.W. Grainger xStock (GWWx)
- Address: `XsSuZjygy7yrbyZJNzBj78ysrKDFMv11HrPPwBUE2Dn`
- Selection bucket: random_inventory_fill
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Avoid this token for now**
- Why: CoinGecko reports only 6 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
- Money consequence: A sudden fall could leave you unable to recover what you put in.
- Reassuring signals: None identified.
- Counts: concern=1; unknown=6; information=0; favorable=0
- Findings:
  - **Liquidity / reserves** — Not verified; Is there money available for trading?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report trading reserves.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=100.0001 | result=100% | detail=approximately 7,295.91 tokens · estimated dollar value unavailable | supporting=Holder count: 6; Supply denominator: 7,295.89822752 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 7,295.90552342; Estimated top-10 dollar value: Not available; Returned token reserve: Not reported; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 6 holders, with the 10 largest wallet groups holding 100% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Do not risk money on this token while these exit and market conditions remain.
- Unanswered:
  - Liquidity / reserves: CoinGecko did not report trading reserves.
  - Selling activity: CoinGecko did not provide enough pool activity to confirm recent sales.
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

## Additional unseen validation cases

### jupiter lend JUPUSD (jlJUPUSD)
- Address: `7GxATsNMnaC88vdwd2t3mwrFuQwwGvmYPrUQ4D6FotXk`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **No major concerns found**
- Why: Several important checks were not verified, so the report cannot establish that this token is safe to buy or easy to sell.
- Money consequence: Recent buying and selling activity shows a functioning market at the time checked, but it does not guarantee the market will still be there when you sell.
- Reassuring signals: 22 token sales were recorded in the last 24 hours. $30,266.45 in trading reserves was reported. The 10 largest wallet groups hold approximately 11.84 million tokens, estimated at approximately $12.45 million using the reported token price. If one of these large owners sells, the price could fall quickly.
- Counts: concern=0; unknown=4; information=3; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=30266.4498723264 | result=$30,266.45 | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: jlJUPUSD / USDC; Top-10 estimated dollar value: $12,449,372.6087; Reserve comparison: Top-10 estimated dollar value is 411.3x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $30,266.45 across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=22 | result=22 sells in 24h | detail=17 buys · 17 sellers reported · $37.14 volume | supporting=Recorded token buys: 17; Sellers reported across pools: 17; 24h volume across returned pools: $37.1357243679; CoinGecko token-wide 24h volume: $37.1357243679; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 22 sales, 17 buys and $37.14 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=35.8056 | result=35.81% | detail=approximately 11.84 million tokens · estimated at approximately $12.45 million | supporting=Holder count: 3,573; Supply denominator: 33,067,277.634353 tokens (data.attributes.normalized_total_supply); Current token price: $1.0514728617; Estimated top-10 token quantity: 11,839,937.1606459; Estimated top-10 dollar value: $12,449,372.6087; Returned token reserve: $30,266.4498723; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 11.84 million tokens, estimated at approximately $12.45 million using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: No major concerns were found in the available checks. That is a limited positive finding, not a promise of safety or profit.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### BRZ Token (BRZ)
- Address: `BRZbFNQDcWLfcdHmAkqEVnLHCAWKTRf6eHyEaWdZp3JN`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Avoid this token for now**
- Why: Only $23.38 in reported trading reserves across 0 returned pools. You could struggle to sell even a small investment and get your money back. CoinGecko reports only 30 holders, with the 10 largest wallet groups holding 99.98% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
- Money consequence: There may not be enough trading money to turn even a small holding back into cash.
- Reassuring signals: None identified.
- Counts: concern=2; unknown=5; information=0; favorable=0
- Findings:
  - **Liquidity / reserves** — Very little trading money (heightened); Is there money available for trading?; value=23.377664561796568 | result=$23.38 | detail=0 returned pools · token-side reserve | supporting=Returned pools: 0; Pool used: Not reported; Top-10 estimated dollar value: Not available; Reserve comparison: Not available; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Only $23.38 in reported trading reserves across 0 returned pools. You could struggle to sell even a small investment and get your money back.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=99.9816 | result=99.98% | detail=approximately 433,149.57 tokens · estimated dollar value unavailable | supporting=Holder count: 30; Supply denominator: 433,229.289074 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 433,149.57488481; Estimated top-10 dollar value: Not available; Returned token reserve: $23.3776645618; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 30 holders, with the 10 largest wallet groups holding 99.98% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Do not risk money on this token while these exit and market conditions remain.
- Unanswered:
  - Selling activity: CoinGecko did not provide enough pool activity to confirm recent sales.
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### Pax Dollar (USDP)
- Address: `HVbpJAQGNpkgBaYBZQBR1t7yFdvaYVp2vCQQfKKEN4tM`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Avoid this token for now**
- Why: Only $28.8 in reported trading reserves across 2 returned pools. You could struggle to sell even a small investment and get your money back. The 10 largest wallet groups hold approximately 1.53 million tokens, estimated at approximately $1.52 million using the reported token price. If one of these large owners sells, the price could fall quickly.
- Money consequence: There may not be enough trading money to turn even a small holding back into cash.
- Reassuring signals: 1 token sales were recorded in the last 24 hours.
- Counts: concern=2; unknown=4; information=1; favorable=0
- Findings:
  - **Liquidity / reserves** — Very little trading money (heightened); Is there money available for trading?; value=28.799970924134133 | result=$28.8 | detail=2 returned pools · token-side reserve | supporting=Returned pools: 2; Pool used: Not reported; Top-10 estimated dollar value: $1,517,634.71365; Reserve comparison: Top-10 estimated dollar value is 52695.7x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Only $28.8 in reported trading reserves across 2 returned pools. You could struggle to sell even a small investment and get your money back.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=1 | result=1 sells in 24h | detail=10 buys · 1 sellers reported · $23.26 volume | supporting=Recorded token buys: 10; Sellers reported across pools: 1; 24h volume across returned pools: $23.2603025095; CoinGecko token-wide 24h volume: $23.2603025095; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 1 sales, 10 buys and $23.26 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=90.4886 | result=90.49% | detail=approximately 1.53 million tokens · estimated at approximately $1.52 million | supporting=Holder count: 170,300; Supply denominator: 1,694,980.254202 tokens (data.attributes.normalized_total_supply); Current token price: $0.9894839169; Estimated top-10 token quantity: 1,533,763.90230383; Estimated top-10 dollar value: $1,517,634.71365; Returned token reserve: $28.7999709241; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 1.53 million tokens, estimated at approximately $1.52 million using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Do not risk money on this token while these exit and market conditions remain.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### EURØP (EUROP)
- Address: `euro5sNHrZC2wu2RoLvy6xxoVMc3Qnd1vjxoWf4MftA`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **High risk — proceed with caution**
- Why: The 10 largest wallet groups hold approximately 2.21 million tokens, estimated at approximately $2.38 million using the reported token price. If one of these large owners sells, the price could fall quickly.
- Money consequence: A sudden fall could leave you unable to recover what you put in.
- Reassuring signals: 446 token sales were recorded in the last 24 hours. $560,648.68 in trading reserves was reported.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=560648.6826547033 | result=$560,648.68 | detail=2 returned pools · token-side reserve | supporting=Returned pools: 2; Pool used: EUROP / USDC; Top-10 estimated dollar value: $2,380,946.03753; Reserve comparison: Top-10 estimated dollar value is 4.2x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $560,648.68 across 2 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=446 | result=446 sells in 24h | detail=261 buys · 82 sellers reported · $87,701.6 volume | supporting=Recorded token buys: 261; Sellers reported across pools: 82; 24h volume across returned pools: $87,701.5977802; CoinGecko token-wide 24h volume: $87,692.5997816; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 446 sales, 261 buys and $87,701.6 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=99.8202 | result=99.82% | detail=approximately 2.21 million tokens · estimated at approximately $2.38 million | supporting=Holder count: 150; Supply denominator: 2,216,464.307924 tokens (data.attributes.normalized_total_supply); Current token price: $1.0761439654; Estimated top-10 token quantity: 2,212,479.10509835; Estimated top-10 dollar value: $2,380,946.03753; Returned token reserve: $560,648.682655; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 2.21 million tokens, estimated at approximately $2.38 million using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Only proceed if you are prepared to lose the money and accept that selling or value can be difficult.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### tGBP (tGBP)
- Address: `2zMqyX4AYCk6mgy5UZ2S7zUaLxwERhK5WjqDzkPPbSpW`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **High risk — proceed with caution**
- Why: The 10 largest wallet groups hold approximately 210,807.75 tokens, estimated at approximately $272,844.8 using the reported token price. If one of these large owners sells, the price could fall quickly.
- Money consequence: A sudden fall could leave you unable to recover what you put in.
- Reassuring signals: 98 token sales were recorded in the last 24 hours. $154,999.01 in trading reserves was reported.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=154999.00821427986 | result=$154,999.01 | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: tGBP / USDC; Top-10 estimated dollar value: $272,844.804743; Reserve comparison: Top-10 estimated dollar value is 1.8x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $154,999.01 across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=98 | result=98 sells in 24h | detail=75 buys · 18 sellers reported · $18,075.89 volume | supporting=Recorded token buys: 75; Sellers reported across pools: 18; 24h volume across returned pools: $18,075.8873304; CoinGecko token-wide 24h volume: $18,074.2012889; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 98 sales, 75 buys and $18,075.89 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=99.3232 | result=99.32% | detail=approximately 210,807.75 tokens · estimated at approximately $272,844.8 | supporting=Holder count: 190; Supply denominator: 212,244.21598017 tokens (data.attributes.normalized_total_supply); Current token price: $1.294282627; Estimated top-10 token quantity: 210,807.74712641; Estimated top-10 dollar value: $272,844.804743; Returned token reserve: $154,999.008214; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 210,807.75 tokens, estimated at approximately $272,844.8 using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Only proceed if you are prepared to lose the money and accept that selling or value can be difficult.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### USDGO (USDGO)
- Address: `72puLt71H93Z9CzHuBRTwFpL4TG3WZUhnoCC7p8gxigu`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **High risk — proceed with caution**
- Why: The 10 largest wallet groups hold approximately 1.07 billion tokens, estimated at approximately $1.07 billion using the reported token price. If one of these large owners sells, the price could fall quickly.
- Money consequence: A sudden fall could leave you unable to recover what you put in.
- Reassuring signals: 13 token sales were recorded in the last 24 hours. $3.96 million in trading reserves was reported.
- Counts: concern=1; unknown=4; information=2; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=3960599.919221431 | result=$3.96 million | detail=1 returned pool · token-side reserve | supporting=Returned pools: 1; Pool used: USDGO / USDC; Top-10 estimated dollar value: $1,074,489,396.58; Reserve comparison: Top-10 estimated dollar value is 271.3x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $3.96 million across 1 returned pool. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=13 | result=13 sells in 24h | detail=16 buys · 12 sellers reported · $133,355.47 volume | supporting=Recorded token buys: 16; Sellers reported across pools: 12; 24h volume across returned pools: $133,355.467691; CoinGecko token-wide 24h volume: $157,354.650973; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 13 sales, 16 buys and $133,355.47 in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=95.2181 | result=95.22% | detail=approximately 1.07 billion tokens · estimated at approximately $1.07 billion | supporting=Holder count: 539; Supply denominator: 1,127,462,857.60829 tokens (data.attributes.normalized_total_supply); Current token price: $1.0008762391; Estimated top-10 token quantity: 1,073,548,711.2203192; Estimated top-10 dollar value: $1,074,489,396.58; Returned token reserve: $3,960,599.91922; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 1.07 billion tokens, estimated at approximately $1.07 billion using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Only proceed if you are prepared to lose the money and accept that selling or value can be difficult.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### EUR CoinVertible (EURCV)
- Address: `DghpMkatCiUsofbTmid3M3kAbDTPqDwKiYHnudXeGG52`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Avoid this token for now**
- Why: CoinGecko reports only 32 holders, with the 10 largest wallet groups holding 99.96% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
- Money consequence: A sudden fall could leave you unable to recover what you put in.
- Reassuring signals: None identified.
- Counts: concern=1; unknown=6; information=0; favorable=0
- Findings:
  - **Liquidity / reserves** — Not verified; Is there money available for trading?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report trading reserves.
  - **Selling activity** — Not verified; Are people actually selling?; value=Not reported | result=Unknown | supporting=Returned pools: 0; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not provide enough pool activity to confirm recent sales.
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=99.9626 | result=99.96% | detail=approximately 1.6 million tokens · estimated dollar value unavailable | supporting=Holder count: 32; Supply denominator: 1,597,779.39 tokens (data.attributes.normalized_total_supply); Current token price: Not reported; Estimated top-10 token quantity: 1,597,181.82050814; Estimated top-10 dollar value: Not available; Returned token reserve: Not reported; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: CoinGecko reports only 32 holders, with the 10 largest wallet groups holding 99.96% of the supply. That is a small reported holder base and concentrated ownership; it does not identify separate people or intent.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: Do not risk money on this token while these exit and market conditions remain.
- Unanswered:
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
- Verdict: **No major concerns found**
- Why: Several important checks were not verified, so the report cannot establish that this token is safe to buy or easy to sell.
- Money consequence: Recent buying and selling activity shows a functioning market at the time checked, but it does not guarantee the market will still be there when you sell.
- Reassuring signals: 8,832 token sales were recorded in the last 24 hours. $16.25 million in trading reserves was reported. The 10 largest wallet groups hold approximately 215.48 million tokens, estimated at approximately $215.06 million using the reported token price. If one of these large owners sells, the price could fall quickly.
- Counts: concern=0; unknown=4; information=3; favorable=0
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=16253483.343620015 | result=$16.25 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: USDG / USDC; Top-10 estimated dollar value: $215,055,307.996; Reserve comparison: Top-10 estimated dollar value is 13.2x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $16.25 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=8832 | result=8,832 sells in 24h | detail=11,501 buys · 661 sellers reported · $7.88 million volume | supporting=Recorded token buys: 11,501; Sellers reported across pools: 661; 24h volume across returned pools: $7,878,943.81605; CoinGecko token-wide 24h volume: $18,820,082.4308; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 8,832 sales, 11,501 buys and $7.88 million in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Developer holdings** — Not verified; How much does the developer hold?; value=Not reported | result=Unknown | supporting=Developer address: Not reported; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report a usable percentage for its identified developer address.
  - **Mint authority** — Not verified; Can someone create more tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether more tokens can be created.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=66.4125 | result=66.41% | detail=approximately 215.48 million tokens · estimated at approximately $215.06 million | supporting=Holder count: 31,248; Supply denominator: 324,453,701.035835 tokens (data.attributes.normalized_total_supply); Current token price: $0.9980392125; Estimated top-10 token quantity: 215,477,814.20042393; Estimated top-10 dollar value: $215,055,307.996; Returned token reserve: $16,253,483.3436; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 215.48 million tokens, estimated at approximately $215.06 million using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Freeze authority** — Not verified; Can someone freeze my tokens?; value=Not reported | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not report whether transfers can be frozen.
- Bottom line: No major concerns were found in the available checks. That is a limited positive finding, not a promise of safety or profit.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.
  - Developer holdings: CoinGecko did not report a usable percentage for its identified developer address.
  - Mint authority: CoinGecko did not report whether more tokens can be created.
  - Freeze authority: CoinGecko did not report whether transfers can be frozen.

### USDT (USDT)
- Address: `Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **Important control risks identified**
- Why: An active freeze authority could stop you from moving or selling these tokens. An active mint authority could create more tokens and reduce each token's share.
- Money consequence: An authorized party can freeze token accounts, which could prevent you from transferring or selling.
- Reassuring signals: 34,792 token sales were recorded in the last 24 hours. $91.4 million in trading reserves was reported. The 10 largest wallet groups hold approximately 2.34 billion tokens, estimated at approximately $2.34 billion using the reported token price. If one of these large owners sells, the price could fall quickly.
- Counts: concern=2; unknown=1; information=3; favorable=1
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=91396352.63511784 | result=$91.4 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: BCH / USDT; Top-10 estimated dollar value: $2,335,053,951.32; Reserve comparison: Top-10 estimated dollar value is 25.5x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $91.4 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=34792 | result=34,792 sells in 24h | detail=34,164 buys · 6,450 sellers reported · $7.18 million volume | supporting=Recorded token buys: 34,164; Sellers reported across pools: 6,450; 24h volume across returned pools: $7,179,365.65494; CoinGecko token-wide 24h volume: $20,426,507.1024; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 34,792 sales, 34,164 buys and $7.18 million in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Mint authority** — More tokens can be created (concern); Can someone create more tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Holder concentration** — Holdings reported; Do a few wallets control a large share?; value=60.8924 | result=60.89% | detail=approximately 2.34 billion tokens · estimated at approximately $2.34 billion | supporting=Holder count: 2,961,445; Supply denominator: 3,839,902,552.91025 tokens (data.attributes.normalized_total_supply); Current token price: $0.9986507318; Estimated top-10 token quantity: 2,338,208,822.128321; Estimated top-10 dollar value: $2,335,053,951.32; Returned token reserve: $91,396,352.6351; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 2.34 billion tokens, estimated at approximately $2.34 billion using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated at $0 | supporting=Developer address: F2NRd2...y4N8oW; Supply denominator: 3,839,902,552.91025 tokens (data.attributes.normalized_total_supply); Current token price: $0.9986507318; Estimated token quantity: 0; Estimated dollar value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, estimated at approximately $0 using the reported token price. Other wallets or developer connections may not be included.
  - **Freeze authority** — Tokens can be frozen (concern); Can someone freeze my tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active freeze authority could stop you from moving or selling these tokens.
- Bottom line: The market may be active, but an authority can change how the token behaves. Treat that control as a material risk.
- Unanswered:
  - Honeypot check: CoinGecko did not verify whether selling is restricted.

### World Liberty Financial USD (USD1)
- Address: `USD1ttGY1N17NEEHLmELoaybftRBUSErhqYiQzvEmuB`
- Selection bucket: additional_stablecoins
- Request: **PASS** HTTP 200; info=ok; data=ok; partial=false
- Verdict: **High risk — proceed with caution**
- Why: The 10 largest wallet groups hold approximately 526.18 million tokens, estimated at approximately $524.06 million using the reported token price. If one of these large owners sells, the price could fall quickly. An active freeze authority could stop you from moving or selling these tokens. An active mint authority could create more tokens and reduce each token's share.
- Money consequence: A sudden fall could leave you unable to recover what you put in.
- Reassuring signals: 15,327 token sales were recorded in the last 24 hours. $23.84 million in trading reserves was reported.
- Counts: concern=3; unknown=1; information=2; favorable=1
- Findings:
  - **Honeypot check** — Not verified; Could I be blocked from selling?; value=unknown | result=Unknown; basis: No screening rule applied because CoinGecko data was unavailable or incomplete; explanation: CoinGecko did not verify whether selling is restricted.
  - **Liquidity / reserves** — Reserves reported; Is there money available for trading?; value=23838832.112005357 | result=$23.84 million | detail=3 returned pools · token-side reserve | supporting=Returned pools: 3; Pool used: USD1 / USDC; Top-10 estimated dollar value: $524,059,970.66; Reserve comparison: Top-10 estimated dollar value is 22.0x the token reserve; basis: BeforeYouBuy reserve screening rule applied to CoinGecko-reported token-side reserve data; this is a market snapshot, not an executable amount; explanation: Trading reserves total $23.84 million across 3 returned pools. The displayed price may not be available for a sale.
  - **Selling activity** — Recent activity reported; Are people actually selling?; value=15327 | result=15,327 sells in 24h | detail=14,787 buys · 1,350 sellers reported · $3.01 million volume | supporting=Recorded token buys: 14,787; Sellers reported across pools: 1,350; 24h volume across returned pools: $3,005,606.45197; CoinGecko token-wide 24h volume: $3,128,605.2541; basis: CoinGecko-reported market activity; recorded sales are not proof of future sellability; explanation: CoinGecko recorded 15,327 sales, 14,787 buys and $3.01 million in returned-pool volume over 24 hours. This shows an active market, but does not promise that your sale will work.
  - **Holder concentration** — Supply is concentrated (heightened); Do a few wallets control a large share?; value=98.232 | result=98.23% | detail=approximately 526.18 million tokens · estimated at approximately $524.06 million | supporting=Holder count: 37,438; Supply denominator: 535,649,256.230722 tokens (data.attributes.normalized_total_supply); Current token price: $0.9959728404; Estimated top-10 token quantity: 526,178,977.38056284; Estimated top-10 dollar value: $524,059,970.66; Returned token reserve: $23,838,832.112; basis: BeforeYouBuy screening rule applied to CoinGecko holder data; combining concentration and holder count is an interpretation, not a CoinGecko verdict; explanation: The 10 largest wallet groups hold approximately 526.18 million tokens, estimated at approximately $524.06 million using the reported token price. If one of these large owners sells, the price could fall quickly.
  - **Mint authority** — More tokens can be created (concern); Can someone create more tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active mint authority could create more tokens and reduce each token's share.
  - **Developer holdings** — Holdings reported; How much does the developer hold?; value=0.0 | result=0% reported | detail=0 tokens · estimated at $0 | supporting=Developer address: Box9BA...SDZMKz; Supply denominator: 535,649,256.230722 tokens (data.attributes.normalized_total_supply); Current token price: $0.9959728404; Estimated token quantity: 0; Estimated dollar value: $0; basis: BeforeYouBuy screening rule applied to a CoinGecko-reported developer-linked percentage; it covers only the address CoinGecko identified; explanation: The identified address holds approximately 0 tokens, estimated at approximately $0 using the reported token price. Other wallets or developer connections may not be included.
  - **Freeze authority** — Tokens can be frozen (concern); Can someone freeze my tokens?; value=yes | result=Yes; basis: CoinGecko-reported security indicator; active authority is surfaced as a concern; explanation: An active freeze authority could stop you from moving or selling these tokens.
- Bottom line: If you proceed, treat this as money you could lose: the token has both control or ownership concerns and a weaker market signal.
- Unanswered:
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
## Historical concentration-policy observations

- Ponke: top-10 concentration 51.8064% was retained as context under the broad-market conditions.
- crow with knife: top-10 concentration 59.639% was retained as context under the broad-market conditions.
- Coinbase Wrapped BTC: top-10 concentration 57.7626% was retained as context under the broad-market conditions.
- Polymarket PreStocks: top-10 concentration 73.7204% was retained as context under the broad-market conditions.
- OpenUSD: top-10 concentration 69.2883% was retained as context under the broad-market conditions.
- Global Dollar: top-10 concentration 66.4125% was retained as context under the broad-market conditions.
- USDT: top-10 concentration 60.8924% was retained as context under the broad-market conditions.
- Wrapped SOL: top-10 concentration 59.6826% was retained as context under the broad-market conditions.

## Review of potentially misleading classifications

- Wrapped SOL is established and its top-10 concentration was 59.68%, which was retained as context under the broad-market conditions. The report describes wallet-group concentration and possible price exposure; it does not call Wrapped SOL fraudulent or unfamiliar. This is an intentional review signal and a reminder that concentration can reflect legitimate protocol, exchange or custody structures.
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

This historical validation record is not a fresh market snapshot. Its concentration observations have been reconciled with the current documented contextual policy, and the current fixture/MVP tests cover the boundary behavior. No token-specific exception or overall safety score is justified; the validation supports the tested screening logic but does not establish safety, fraud prediction or complete market coverage.
