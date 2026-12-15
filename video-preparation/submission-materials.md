# BeforeYouBuy submission materials

## Project

**BeforeYouBuy — Check the token before you risk your money.**

Like a vehicle history check, but for crypto tokens. BeforeYouBuy turns available CoinGecko data for Solana tokens into a clear consumer conclusion: what was found, why it matters, and what it could mean for getting money back.

More information doesn't always lead to better decisions. BeforeYouBuy focuses on the information that matters, explains why it matters and helps ordinary people understand what they're risking.

## Short description

BeforeYouBuy is a beginner-friendly Solana token check. It examines holder concentration, developer-linked holdings, reported trading reserves, recent buying and selling, mint authority, freeze authority, and CoinGecko’s selling-restriction indicator. It leads with a plain-English bottom line, then provides expandable evidence for readers who want the technical details.

## Problem

First-time buyers are often shown a familiar token name, a confident message, or a raw chart and asked to risk money without understanding whether they could sell later. Existing tools frequently leave the user with statistics, labels, and a disclaimer instead of a useful conclusion.

## Solution

BeforeYouBuy turns evidence into practical consumer meaning. A report can say that less than a dollar of reported reserves and no recent activity make a small exit difficult, or that an active freeze authority could stop transfers. It identifies concerns without pretending to prove fraud or predict the future.

## Audience

People with zero cryptocurrency knowledge who have been sent a Solana token address and want a direct answer before buying. No wallet, account, or advanced research is required.

## CoinGecko integration

CoinGecko provides the evidence. BeforeYouBuy explains what it means for your money.

The app uses CoinGecko’s on-chain Solana token info endpoint for identity, holders, ownership distribution, developer-linked holdings, mint/freeze authorities, and selling-restriction data. It uses the token-data endpoint with `top_pools` for token-side reserves, pool direction, buying/selling activity, buyer/seller counts, and volume. The server normalizes those fields and applies deterministic BeforeYouBuy screening rules; the API credential remains server-side.

## Solana integration

The product accepts arbitrary supported Solana token addresses, validates them, and requests CoinGecko’s Solana network data. The five live examples are convenience paths into the same report engine, not hard-coded results. No wallet connection or transaction signing is needed.

## Differentiators

- A bottom line first, with a short reason and direct money consequence.
- Strong warnings when exit, ownership, or control evidence warrants them.
- Unknown fields remain unknown instead of being treated as safe.
- Expandable technical evidence for users who want to inspect the source data.
- Fresh-check links, dated PDFs, and visual PNG summaries for sharing.
- A simple flow designed for people who do not know crypto terminology.

## Future potential

The same consumer interpretation layer could support additional networks, more market-depth context, change-over-time comparisons, and user-selected check thresholds while preserving the core rule: explain the consequence before showing the dashboard.

## YouTube

### Suggested title

BeforeYouBuy: Check the Token Before You Risk Your Money

### Suggested description

Someone sends you a token with a familiar name and says it is about to take off. BeforeYouBuy checks the available CoinGecko evidence and explains what it could mean for your money — no wallet and no crypto expertise required.

This demo shows a serious low-activity token, a contrasting active market, a control-risk case, expandable evidence, a PDF export, and a shareable PNG.

Built for the CoinGecko Long Tail Hackathon Consumer Apps track. CoinGecko provides the evidence. BeforeYouBuy explains what it means for your money.

Live app: https://beforeyoubuy-six.vercel.app/
Live demo: https://beforeyoubuy-six.vercel.app/demo/
Repository: https://github.com/dalamaa/BeforeYouBuy

### Publish before submission

Replace the placeholder below with the public YouTube URL after the final voice-over/video upload:

`PUBLIC_DEMO_VIDEO_URL: pending`

## X post

Crypto beginners do not need another dashboard full of numbers.

BeforeYouBuy checks a Solana token and explains what the evidence could mean for your money: could you sell, is there trading money, can supply change, and can transfers be stopped?

CoinGecko provides the evidence. BeforeYouBuy explains what it means for your money.

Try it: https://beforeyoubuy-six.vercel.app/

## Final submission checklist

- [x] Live application works: https://beforeyoubuy-six.vercel.app/
- [x] Public GitHub repository: https://github.com/dalamaa/BeforeYouBuy
- [x] Interactive demo: https://beforeyoubuy-six.vercel.app/demo/
- [x] Example report: https://beforeyoubuy-six.vercel.app/sample-report.html
- [x] README documents setup, CoinGecko endpoints, Solana use, attribution, validation, and limitations.
- [x] `.env.example` is present; no credential is committed.
- [x] Four current README screenshots are real production artifacts.
- [x] PDF and PNG exports were downloaded and visually inspected.
- [x] Share modal, fresh-check links, invalid input, unavailable token handling, and mobile layout were checked.
- [x] `video-preparation/` contains the numbered screenshots, contact sheet, refreshed production capture, final narrated MP4, subtitles, transcript, thumbnail, timeline, and manifest.
- [x] The final narration uses the offline Kokoro voice workflow and is synchronized to the captured product interactions.
- [ ] Upload the final narrated demo video, then replace the pending URL in this file and the README.
- [ ] Paste the public video URL into the official hackathon submission form.
