# BeforeYouBuy

BeforeYouBuy is a beginner-first Solana token report. It translates live CoinGecko evidence into plain-English explanations of what could happen to an ordinary person's money before they buy.

## Run locally

The static prototype can still be previewed without credentials:

```bash
python3 -m http.server 8000
```

That preview shows the clearly labeled example report using simulated data. The live lookup requires a Vercel-compatible runtime because the CoinGecko key must stay server-side.

For the live application, install the Vercel CLI if needed and run:

```bash
npm install
vercel dev
```

Then open the local URL Vercel provides. `vercel dev` loads the project-root `.env` automatically. The `.env` file must contain:

```text
COINGECKO_API_KEY=
```

Never put the value in `index.html`, `app.js`, browser requests, committed files, or logs. `.env`, `.env.local`, and other local environment files are excluded by both `.gitignore` and `.vercelignore`. Add the same `COINGECKO_API_KEY` variable in the Vercel project settings for deployment; do not paste it into source code.

## MVP architecture

- `index.html`, `styles.css`, and `app.js` remain a lightweight static frontend.
- `api/check-token.js` is the only server route. It validates the Solana address, calls CoinGecko's Pro API with the `x-cg-pro-api-key` header, normalizes the response, and handles the PDF snapshot request.
- The two CoinGecko endpoints are requested in parallel:
  - `/onchain/networks/solana/tokens/{address}/info`
  - `/onchain/networks/solana/tokens/{address}?include=top_pools`
- There is no database, login, wallet connection, or additional data provider.
- A short in-memory cache and per-instance request limit reduce duplicate calls and casual abuse. They are intentionally lightweight; a high-volume deployment would need a managed edge limit later.
- Shared URLs contain only the public Solana token address. Opening one requests the latest available report again.
- PDF downloads send the already displayed report snapshot back to the server for clean PDF generation; they do not make credentials or raw API responses public.
- The live demo uses one shared five-token configuration for its cards and the in-report previous/next navigation, so demo links cannot drift apart or point at duplicate addresses.

## Report checks

The report is organized around three consumer questions:

1. Could I struggle to get my money back?
   - Reported pool reserves.
   - Recent recorded selling activity.
   - Possible selling restrictions, kept unknown when CoinGecko cannot confirm them.
2. Could my money lose value suddenly?
   - Top-10 holder concentration.
   - Developer-linked holdings.
   - Active mint authority.
3. Could someone control my tokens?
   - Active freeze authority.

Every finding leads with the possible financial consequence. The report first gives a deterministic consumer conclusion — such as `Avoid this token for now`, `High risk — proceed with caution`, `Important control risks identified`, `Not enough information — avoid for now`, or `No major concerns found` — then shows warnings, reassuring context, unanswered checks, and a bottom line. The collapsed `More details` panel includes the actual value, API field, source, freshness, supporting data, interpretation, limitation, and a CoinGecko documentation link. Missing and null data remains unknown. The app does not create a numerical safety score or claim to prove fraud.

### Screening indicators

The interpretation layer uses one centralized set of provisional consumer-screening heuristics:

- Reported token-side reserves: concern below `$10,000`; heightened below `$1,000`.
- Reported holder count: concern below `100`; heightened below `10`.
- Top-10 concentration: concern above `50%`; heightened above `80%`.
- Developer-linked holdings: concern at or above `10%`; heightened at or above `25%`.
- Active mint or freeze authority: concern when CoinGecko reports it as active.
- Positive CoinGecko selling-restriction indicator: heightened concern.

CoinGecko supplies the security indicators and numerical fields. BeforeYouBuy applies the documented screening rules, combines related values such as holder count, concentration, reserves and recent activity, and translates the result into plain-English financial consequences. A serious exit concern can outweigh reassuring signals; broad ownership, healthy reserves and active trading can keep concentration from being treated as a standalone conclusion. These rules identify concerns rather than prove fraud, and missing information remains `Not verified`.

## Sharing and PDF export

After a live check, the report offers:

- Link sharing through WhatsApp, X/Twitter, Telegram, email, copy link, and the browser's native share sheet when available. Each link contains only the public token address and retrieves fresh CoinGecko data when opened.
- A branded PNG summary with the current verdict, key figures, money consequence, timestamp, address, source, and one concise limitation. Browsers that support file sharing or clipboard image writes can use those actions; otherwise the image can be downloaded.
- A dated, single-column editorial PDF snapshot containing the same bottom line, plain-English findings, grouped warnings and context, technical evidence, CoinGecko attribution, page numbers, and a clickable link to check the token again.
- A compact homepage section explaining the three ways to keep, share, or re-check a report after the decision.

No account, wallet, or database is required.

## Tests

Run syntax and deterministic backend tests:

```bash
npm run check:syntax
npm run test:mvp
```

The fixture tests cover the authenticated header shape without printing a key, normalized findings, invalid input, a two-endpoint 404, partial endpoint availability, null versus zero, and PDF creation. The earlier live feasibility harness remains available as a separate server-side investigation:

```bash
python3 scripts/test_coingecko.py
```

It loads `COINGECKO_API_KEY` from the project-root `.env` and does not expose the credential.

## CoinGecko documentation

- [Token information by contract address](https://docs.coingecko.com/reference/token-info-contract-address)
- [Token data by contract address](https://docs.coingecko.com/reference/token-data-contract-address)
- [Authentication](https://docs.coingecko.com/reference/authentication)
- [Errors and rate limits](https://docs.coingecko.com/docs/errors-and-rate-limits)
