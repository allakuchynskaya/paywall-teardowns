# How Higgsfield sells its plans: paywall teardown

Higgsfield, an AI video tool, offers 50 bonus credits for a business email at sign-in, shows a discount with a timer on the home screen and repeats the same discount on the pricing page. Six screens on mobile web.

I took these notes from my own screenshots, captured on 2 December 2026. Prices and offers change by country, account and week. No screenshots of the app: I redrew the key screens from my notes, the originals belong to the app.

## The path

```mermaid
flowchart LR
  A([Opens the site]) --> S1[Sign-in with a credits bonus]
  S1 -- Work email --> B1[+50 credits]
  S1 --> S2[Home: discount banner with a countdown]
  B1 --> S2
  S2 --> S3[Promo: connect a tool]
  S3 --> P2([3 free days])
  S2 -- Get Now --> S4[Offer page: timer above the plans]
  S4 --> S5[Plan card with free generations]
  S5 --> S6[Reviews and questions]
  S5 --> P([Pays with the discount])
```

## Screen by screen

![Higgsfield, four key screens redrawn: sign-in with 50 bonus credits, home banner with 31% off and a countdown, offer page with a timer, Pro monthly plan card](../assets/higgsfield-screens.png)

### 1. Sign-in with a credits bonus

The sign-in sheet lists five providers. Under the email field one line: get 50 bonus credits for a business email.

**Why it matters.** The first reward is offered before the account exists. My observation.

### 2. Discount banner with a countdown

The home screen carries a banner: Get Premium with 31% off, a countdown under it and a Get Now button. Upgrade stays in the header.

**Why it matters.** Only 6.9% of subscriptions are sold with a discount. ([Adapty, State of In-App Subscriptions 2026](https://adapty.io/state-of-in-app-subscriptions-report/)) If you run a timer, it has to end at a real deadline.

### 3. Free days for connecting a tool

A promo screen offers 3 days of unlimited use for connecting the product to an AI assistant.

**Why it matters.** The free days are earned by an action. Nobody hands them out at sign-up. My observation.

### 4. Offer page: timer above the plans

The page opens with Unlock All Features with up to 31% off and a line that the discount expires in under three hours. Basic monthly at $5 comes first, then Pro annual with $29 struck to $20.

**Why it matters.** The discount and the clock are the same on the home banner and on the offer page. The banner showed 2:59:36 left on my screenshot, so it looks like a three-hour window that starts with the visit. I did not check whether it starts again. Also, 31% is exactly the gap between Pro billed monthly ($29) and Pro billed annually ($20). Copy the consistency. Use a timer only with a real deadline. My observation.

### 5. Plan card with free generations

Pro monthly at $29 lists credits per month and a highlighted block of free generations on a named model.

**Why it matters.** 48% of the top paywalls use a feature checklist. ([Adapty, State of Paywalls 2026](https://adapty.io/state-of-paywalls-2026/))

### 6. Proof and questions under the plans

Below the plans: a line about a community of 40 million creators, review cards and a FAQ about credits.

**Why it matters.** 27% of the top paywalls show social proof. ([Adapty, State of Paywalls 2026](https://adapty.io/state-of-paywalls-2026/)) I found no public number for what it does on a web pricing page.

## What to take from it

- Reward an action that is useful to you: a work email, a connected tool.
- Show one discount on the banner and on the offer page, with the same number. Add a deadline only if it is real.
- Answer questions about credits under the plans, where the price is.

Fits: AI tools and anything sold by usage.

## See also

- [Nine paywalls side by side](comparison.md)
- [Tinder](tinder.md)
- [Duolingo](duolingo.md)
- [The screens and the other six teardowns in Day Zero Kit](https://alla.studio/kit) (paid, $84)

---

By [Alla Kuchynskaya](https://alla.studio/about), senior product designer, 12+ years in startups. Free to quote and reuse with a link ([CC BY 4.0](../LICENSE-CONTENT.md)). Not affiliated with Higgsfield.
