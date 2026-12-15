# BeforeYouBuy

**Check the token before you risk your money.**

Like a vehicle history check, but for crypto tokens.

More information doesn't always lead to better decisions. BeforeYouBuy focuses on the information that matters, explains why it matters and helps ordinary people understand what they're risking.

Understand what could go wrong before buying — no crypto expertise needed.

[Live application](https://beforeyoubuy-six.vercel.app/) · [Interactive live demo](https://beforeyoubuy-six.vercel.app/demo/) · [Example report](https://beforeyoubuy-six.vercel.app/sample-report.html) · Demo video: pending public recording

**CoinGecko Long Tail Hackathon · Consumer Apps track**

![BeforeYouBuy homepage](docs/screenshots/homepage-check-token.png)

*The homepage puts the only required action first: paste a Solana token address and get a consumer-readable report.*

## The problem

Someone sends a token address with a confident message: “This is about to take off.” A first-time buyer has no simple way to answer the questions that matter most:

- Could I sell this later?
- Is there enough trading money for a normal-sized exit?
- Can a few wallets move the price sharply?
- Can someone create more tokens or freeze mine?
- What does the available evidence mean for my money?

Most token tools answer with raw numbers, security labels, or a score. BeforeYouBuy turns the available evidence into a short conclusion first, then lets the reader open the evidence behind it.

## How a beginner uses it

1. **Check it.** Paste the Solana token address, or choose a live example.
2. **Understand it.** Read the bottom line, the reason it matters, and the likely financial consequence. Open any finding for the supporting data and technical source.
3. **Keep it.** Download a dated PDF or branded PNG snapshot of the report.
4. **Share it.** Share a fresh-check link through WhatsApp, X, Telegram, email, copy link, or the browser share sheet.

A shared link contains the public token address and requests a fresh report when opened. A PDF or PNG is a dated record of what the report showed when it was created. That distinction matters because reserves, holders, activity, and authority data can change.

## What the product does

| Capability | Consumer outcome |
| --- | --- |
| Seven checks: holder base and concentration, developer-linked holdings, reserves, recent selling, mint authority, freeze authority, and CoinGecko’s selling-restriction indicator | Answers the questions a buyer is most likely to ask before risking money |
| Deterministic assessment rules | The same evidence produces the same conclusion; no hidden model or token-specific exception |
| Combined signal | A weak market and concentrated ownership can matter together more than either number alone |
| Financial consequence for each material finding | Explains what the evidence could mean for getting money back or preserving value |
| Prioritized warnings | The report leads with the findings most likely to affect exit, control, or sudden value loss |
| Favorable findings and unknowns | A positive signal is not overstated, and missing data is not treated as safe |
| Expandable evidence | Users can see values, fields, source, freshness, calculation, interpretation, and limitations when they want them |
| Five curated live demo tokens | Judges and beginners can see contrasting reports without finding their own token first |
| Continuous demo navigation | Move between the five examples without returning to the demo landing page |
| Simulated example report | Explore the complete report format without making a live API request |
| Dated PDF snapshot | Keep a readable, single-column record that can be printed or sent to someone else |
| Branded PNG summary | Save the bottom line and key consequence as an image |
| Social and direct sharing | Send a report through common channels or copy a canonical check link |
| Canonical fresh-check links | A link re-checks the address instead of pretending an old result is current |
| Responsive layout | The check and report remain usable on desktop and mobile screens |
| No wallet or account required | A beginner can check a token without connecting a wallet or signing anything |
| Graceful errors and missing-data handling | Invalid addresses, unavailable endpoints, partial responses, and unknown fields get an understandable result |
| Independent validation | Reused and unseen Solana addresses, boundary thresholds, missing data, fixtures, PDF output, and UI contracts are tested |

## What a useful report looks like

The report does not stop at “top-10 concentration: 100%.” It says what that could mean:

> **Avoid this token for now.**
>
> **Why?**
>
> This token has less than $1 in reported trading reserves and only 2 reported holders.
>
> **What this means for your money**
>
> Even a small investment could be difficult to sell. You may struggle to get your money back.

That is a warning about evidence and financial exposure, not a claim that the creator committed fraud. A reassuring report is equally specific:

> **No major concerns found.**
>
> CoinGecko reported substantial reserves and recent buying and selling activity, and the available checks found no major control or ownership concern.
>
> This is a limited positive finding, not a promise that the token will keep its value or remain sellable.

The report uses the same interpretation layer for arbitrary supported Solana addresses. The five demo tokens are examples, not hard-coded outcomes.

## Five live examples

The table below records the five curated reports from the independent validation snapshot dated **December 12, 2026**. These are dated observations from the same engine; they are not current guarantees.

| Token | Snapshot conclusion | What it demonstrates |
| --- | --- | --- |
| [Coca-Cola](https://beforeyoubuy-six.vercel.app/?address=zSeMJ35cs64gxDJ8L1BUUYxqMyVUWQcsDtnFmPWpump&demo=1#report-preview) | **Avoid this token for now** | Less than $1 in reported reserves plus 2 reported holders and 100% top-10 concentration make a small exit look difficult |
| [Wrapped SOL](https://beforeyoubuy-six.vercel.app/?address=So11111111111111111111111111111111111111112&demo=1#report-preview) | **No major concerns found** | A functioning market and substantial reported reserves can support a reassuring available-checks conclusion, while unanswered fields remain visible |
| [USD Coin](https://beforeyoubuy-six.vercel.app/?address=EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v&demo=1#report-preview) | **Important control risks identified** | An active mint authority and active freeze authority can matter even when reserves and activity are substantial |
| [BONK](https://beforeyoubuy-six.vercel.app/?address=DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263&demo=1#report-preview) | **No major concerns found** | Large recorded activity, reported reserves, and disabled mint/freeze authorities produce a clear but limited positive result |
| [Don’t Jeet This](https://beforeyoubuy-six.vercel.app/?address=4KQQryJ97msTZFAhJSeYACLH8RmgAjQuLpN2NZTRpump&demo=1#report-preview) | **Avoid this token for now** | 1 reported holder, 100% top-10 concentration, and only about $1,323 in reported reserves combine into a strong exit warning |

Open the [live demo](https://beforeyoubuy-six.vercel.app/demo/) to run these examples through the current API. Live values can change after the validation snapshot.

## How CoinGecko powers BeforeYouBuy

> **CoinGecko provides the evidence. BeforeYouBuy explains what it means for your money.**

BeforeYouBuy calls CoinGecko’s on-chain Solana endpoints from the server. The API key stays server-side. The browser receives a normalized report, not the credential.

Without CoinGecko’s live on-chain endpoints, BeforeYouBuy cannot produce the current market, ownership, authority, or selling-restriction evidence that drives its report.

### Endpoints

| CoinGecko endpoint | Data used |
| --- | --- |
| `GET /onchain/networks/solana/tokens/{address}/info` | Token identity, holders, top-10 distribution, developer-linked holdings, mint authority, freeze authority, and the selling-restriction indicator when reported |
| `GET /onchain/networks/solana/tokens/{address}?include=top_pools` | Token-side reserves, returned pools, pool direction, 24-hour buys, sells, buyers, sellers, and pool volume |

### From API field to user conclusion

| Evidence in the report | Transformation | User-facing meaning |
| --- | --- | --- |
| Holder count and top-10 distribution | Normalize the reported fields; apply the documented holder and concentration thresholds; combine them when both indicate a narrow market | A small or concentrated reported ownership base can make a sudden price move more damaging |
| Developer-linked holdings | Read CoinGecko’s reported percentage for the identified developer-linked address; estimate quantity and marked value when supply and price are available | A large reported holding could create selling pressure; it covers only the address CoinGecko identified |
| `total_reserve_in_usd` or returned pool `reserve_in_usd` | Prefer token-side total reserves; otherwise use the first usable returned pool reserve; compare against the reserve thresholds | Very little reported trading money can make even a small exit difficult |
| Pool transactions and volume | Resolve whether the token is the base or quote side, then sum token-direction buys, sells, buyers, sellers, and volume across returned pools | Recent activity shows that a market was recorded at check time; it does not guarantee a future sale |
| `mint_authority` | Surface an active authority as a concern and a disabled authority as a favorable finding | More tokens may be created, which could reduce each token’s share |
| `freeze_authority` | Surface an active authority as a concern and a disabled authority as a favorable finding | An authorized party could prevent transfers or sales |
| `is_honeypot` | Show a positive selling-restriction signal as a heightened concern; show unavailable data as unknown | A possible selling restriction can leave money trapped; unknown is not treated as clear |
| All seven findings together | Apply centralized deterministic screening rules, prioritize exit and control concerns, and select a verdict | `Avoid this token for now`, `High risk — proceed with caution`, `Important control risks identified`, `Not enough information — avoid for now`, or `No major concerns found` |

The layers are deliberately separate:

- **CoinGecko indicators:** fields and activity data reported by CoinGecko.
- **BeforeYouBuy calculations:** normalization, pool-direction handling, sums, percentages, and estimated marked values.
- **BeforeYouBuy screening rules:** fixed provisional thresholds for prioritizing consumer concerns.
- **BeforeYouBuy combined assessment:** deterministic logic that chooses the strongest relevant conclusion.
- **Plain-English report:** a concise explanation of the possible financial consequence, with expandable evidence below it.

```mermaid
flowchart LR
  A[Solana token address] --> B[CoinGecko on-chain API]
  B --> C[Normalize fields and pool data]
  C --> D[Apply screening rules]
  D --> E[Build consumer assessment]
  E --> F[Web report]
  E --> G[Dated PDF snapshot]
  E --> H[Branded PNG]
  E --> I[Fresh-check and share links]
```

### Why these data points matter

CoinGecko data can support useful consumer conclusions without pretending to predict the future. For example, less than a dollar of reported reserves is a compelling reason to avoid risking money because an ordinary exit may not have enough market depth. An active freeze authority is a material control risk because the available data says transfers may be stopped. A large, active market can be reassuring context, but it cannot erase an unanswered selling-restriction check or guarantee the next sale.

## Visual evidence

These are real artifacts captured from the application or its verified PDF output. The PDF previews are rendered from generated PDFs and inspected at full page size.

![Current Coca-Cola live report](docs/screenshots/report-coca-serious-current.png)

*Current live report: “Avoid this token for now” is followed by the evidence and the money consequence.*

![Current BONK reassuring report](docs/screenshots/report-bonk-reassuring-current.png)

*Contrasting live report: recent activity and reported reserves are presented as positive context while an unanswered selling-restriction check remains visible.*

![Current simulated example report](docs/screenshots/sample-report-current.png)

*Simulated example: the same short summary structure works for a different risk condition.*

The repository also includes the [current downloaded PDF preview](docs/screenshots/pdf-coca-current-first-page.png), [generated PNG summary](docs/screenshots/png-coca-current.png), and [sharing modal capture](docs/screenshots/share-modal-current.png). The complete numbered capture package, video review cut, narration, timeline, and manifest are in [`video-preparation/`](video-preparation/).

These artifacts were captured from the deployed application on December 15, 2026. Live values are time-sensitive; the screenshots document the product’s current behavior, not permanent token conclusions.

## Validation and testing

### Automated checks

Run the repository checks after installing dependencies:

```bash
npm install
npm run check:syntax
npm run test:mvp
npm run test:ui
```

The deterministic fixture suite covers:

- authenticated CoinGecko request headers without printing the credential;
- valid, invalid, empty, and malformed Solana addresses;
- complete responses, two-endpoint 404s, partial endpoint availability, null values, and zero values;
- the seven normalized findings and consumer verdict construction;
- PDF creation from simulated and live-shaped report objects;
- the report sharing and PDF request contract;
- stale-request protection when a newer lookup completes first;
- demo navigation, canonical demo configuration, and the share-image surface.

### Independent validation

[`FINAL_VALIDATION.md`](FINAL_VALIDATION.md) contains the detailed dated run. It re-used 30 independently selected Solana addresses, added 10 previously unseen addresses, and exercised the five curated demo tokens. It also records threshold boundaries, missing and unavailable data, invalid input, partial responses, fixture/PDF checks, and the limitations of the interpretation layer.

The validation result was **30/30** reports for the reused sample and **10/10** reports for the additional unseen sample. A generated report means the application handled the data and produced a conclusion; it does not mean the token was safe.

### Live and manual verification

On December 15, 2026, the deployed homepage, manual check, live demo navigation, example report, expandable evidence, PDF download, sharing modal, PNG download, invalid input, unavailable token handling, logo reset, and mobile report layout were checked in Chrome. The normal live report flows produced no console errors or warnings. The unavailable-token check returns the intended user-facing 404 report state; the browser logs that expected API 404 while testing it.

## Architecture and repository

```text
index.html              Homepage and live check form
sample-report.html      Simulated example report
demo/index.html         Five-token live demo landing page
demo-config.js          Shared curated demo addresses and labels
demo/demo.js            Demo cards and query-string navigation
app.js                  Report rendering, sharing, PNG, PDF requests, URL state
styles.css              Responsive interface and report styling
api/check-token.js      Vercel server route, CoinGecko calls, assessment, PDF generation
scripts/test_mvp.js     Deterministic backend/fixture tests
scripts/test_ui_contract.js
                         Static UI contract tests
FINAL_VALIDATION.md     Detailed independent validation record
docs/screenshots/       Verified screenshots and rendered PDF previews
```

### Stack

- Vanilla HTML, CSS, and JavaScript for a small, dependency-light frontend.
- A Vercel serverless function for address validation, CoinGecko requests, normalization, assessment, and PDF generation.
- CoinGecko Analyst API on the server side.
- `pdf-lib` for PDF export.
- No database, login, wallet connection, or additional market-data provider.

### Server API

`GET /api/check-token?address={solanaAddress}` returns a normalized live report. `GET /api/check-token?sample=blueberry` returns the clearly labeled simulated example report. `POST /api/check-token` with `{ "format": "pdf", "report": { ... } }` returns a PDF for the report already displayed in the browser.

The server validates the address, requests the two CoinGecko endpoints in parallel, applies a short in-memory cache and lightweight per-instance rate limit, and returns partial/unknown findings when data is incomplete. It does not put the API key in the browser or in shared URLs.

### Run locally

```bash
git clone https://github.com/dalamaa/BeforeYouBuy.git
cd BeforeYouBuy
npm install
cp .env.example .env
```

Put a private CoinGecko key in `.env`:

```text
COINGECKO_API_KEY=your_key_here
```

For the static homepage and simulated report only:

```bash
python3 -m http.server 8000
```

For live checks, use a Vercel-compatible local runtime:

```bash
npx vercel dev
```

The deployed project needs `COINGECKO_API_KEY` in its environment settings. Never commit the value. The repository includes [`.env.example`](.env.example) with a placeholder only.

### Deploy

The project is deployed at [beforeyoubuy-six.vercel.app](https://beforeyoubuy-six.vercel.app/). Configure the environment variable in Vercel, then deploy the repository with the Vercel CLI or the connected GitHub project. Verify the homepage, demo, sample report, one serious live token, one reassuring live token, PDF export, and server errors after deployment.

## Methodology and limits

BeforeYouBuy uses transparent provisional screening rules to decide which evidence deserves a warning. Current thresholds are:

- reported reserves below **$10,000**; heightened below **$1,000**;
- fewer than **100** reported holders; heightened below **10**;
- top-10 concentration above **50%**; heightened above **80%**;
- developer-linked holdings at or above **10%**; heightened at or above **25%**;
- an active mint authority, active freeze authority, or positive selling-restriction indicator reported by CoinGecko.

These thresholds are screening heuristics, not universal financial standards, safety scores, or fraud predictors. A warning identifies a concern in the available evidence. It does not prove fraud, identify intent, or predict what will happen next. A reassuring result means no major concern was found in the available checks; it is not a promise of safety, profit, or future sellability.

The report does not verify liquidity locking, creator-wallet history, token impersonation, every wallet a team may control, or the exact execution of a future trade. CoinGecko data can be delayed, incomplete, or different when the next report is generated. Unknown values stay unknown.

## Hackathon fit and submission status

The [official Consumer Apps track page](https://superteam.fun/earn/listing/long-tail-consumer-apps-with-coingecko-data/) says judges look for usefulness, CoinGecko data at work, end-to-end execution, meaningful Solana integration, and clear design/demo. It also asks for a live app or demo, public GitHub repository, a public demo video of up to three minutes, a README with setup and `.env.example`, a short CoinGecko usage section, a Solana usage section, two to four screenshots or GIFs, and attribution wherever CoinGecko data is shown.

BeforeYouBuy maps to that brief as follows:

| Official judging lens | Evidence in this repository |
| --- | --- |
| Usefulness | A concrete pre-purchase decision for people who do not know crypto terminology |
| CoinGecko data at work | Two on-chain endpoints drive seven findings, the combined verdict, evidence, demo, and exports |
| Execution | Live Vercel app, server-side key handling, error states, PDF/PNG/share flows, fixtures, and independent validation |
| Solana integration | The product accepts Solana token addresses and queries CoinGecko’s `solana` on-chain network; no wallet or transaction is required for this consumer use case |
| Design and demo | Check-first homepage, plain-English money consequences, expandable evidence, five-token live demo, simulated report, and dated exports |

The repository history shows the submission feature set being built on **December 11–12, 2026**: the consumer report interpretation, threshold validation, live five-token demo, navigation, sharing, PDF/PNG exports, and judge-facing documentation. If the project existed before the hackathon window, this is the clearly separate feature set to describe in the submission form under the organizer’s existing-project rule.

Remaining submission items:

- Record and publish a demo video of up to three minutes, then replace “Demo video: pending public recording” at the top of this README with the public link.
- Capture browser screenshots of the final homepage, live demo/navigation, share modal, and generated PNG; the README already includes the verified PDF previews and available report artifact.
- Complete the official submission form and confirm any identity, eligibility, or deadline details shown there.

## CoinGecko references

- [Token information by contract address](https://docs.coingecko.com/reference/token-info-contract-address)
- [Token data by contract address](https://docs.coingecko.com/reference/token-data-contract-address)
- [Authentication](https://docs.coingecko.com/reference/authentication)
- [Errors and rate limits](https://docs.coingecko.com/docs/errors-and-rate-limits)
- [CoinGecko attribution guide](https://brand.coingecko.com/)

**Disclaimer:** BeforeYouBuy reflects available CoinGecko data at the time of a check. It does not guarantee safety, future value or that you can sell.
