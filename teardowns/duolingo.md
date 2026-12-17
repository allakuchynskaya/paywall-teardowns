# How Duolingo sells its paid plan: paywall teardown

Duolingo asks "paid or free?" as the last onboarding question, lets you choose the day of the trial reminder, and gives the 7-day trial only on yearly plans. Five screens from onboarding to the store sheet.

I took these notes from my own screenshots, captured on 2 December 2026. The interface was in Russian, the quotes are my translation. Prices and offers change by country, account and week. No screenshots of the app: I redrew the key screens from my notes, the originals belong to the app.

## The path

```mermaid
flowchart LR
  A([Finishes onboarding]) --> S1[Paid or free, as a question]
  S1 -- Free --> X1([Free learning with ads])
  S1 -- Paid --> S2[Free against paid table]
  S2 --> S3[Picks the reminder day]
  S3 -- Closes --> X2([Leaves the offer])
  S3 --> S4[Plans: trial only on yearly]
  S4 -- Yearly --> S5[Store sheet repeats the terms]
  S4 -- Monthly --> P2([Pays today, no trial])
  S5 --> P([Trial starts, charge in 7 days])
```

## Screen by screen

![Duolingo, four key screens redrawn: paid or free question, free against Super table, reminder day picker, plans with a trial only on yearly](../assets/duolingo-screens.png)

### 1. Paid or free, as a question

The last onboarding screen asks where to start. Two cards: the paid plan marked Recommended, and free learning with ads.

**Why it matters.** The first paywall looks like one more onboarding question. In the typical app, paywalls inside onboarding turn 0.85% of views into a paid subscription, later ones 0.23%. ([Adapty, State of Paywalls 2026](https://adapty.io/state-of-paywalls-2026/))

### 2. Free against paid table

A headline with a number: progress 4.2 times faster on the paid plan. Then a five-row table, the free column against the paid one. The button offers a free trial week.

**Why it matters.** 66% of the top paywalls offer a trial, and 83% of those say so on the button. ([Adapty, State of Paywalls 2026](https://adapty.io/state-of-paywalls-2026/))

### 3. You pick the reminder day

A promise to remind you before the trial ends, with two dated options: 2 days before or 3 days before.

**Why it matters.** 39.8% of 7-day trial cancellations happen on day zero, for 3-day trials it is 55.4%. My reading: a dated reminder takes away the reason to cancel at once. ([RevenueCat, State of Subscription Apps 2026](https://www.revenuecat.com/state-of-subscription-apps/))

### 4. Plans: trial only on yearly

Yearly individual and family plans come with 7 days free. The monthly plan sits lower under a no-trial heading. The button says try for €0.00. Individual is €80.99 a year, shown larger as €6.75 a month. Family is €119.99 a year, shown as €9.99 a month. The individual plan paid monthly is €11.99.

**Why it matters.** 67% of the top paywalls preselect the annual plan. Here the trial itself is the reason to pick it. ([Adapty, State of Paywalls 2026](https://adapty.io/state-of-paywalls-2026/))

### 5. The store sheet repeats the terms

The system purchase sheet states the 1-week free trial, the yearly price and the date the charge starts.

**Why it matters.** The free week is on four screens in a row: the table, the reminder, the plans and the store sheet. The dates did not match on my phone. The app dated the "2 days before" reminder 7 December, and the store sheet set the first charge for 8 December. It may be a time zone. Check both dates in your own flow. My observation.

## What to take from it

- Ask paid or free as the last onboarding question, with the free option visible.
- Let people pick the day of the reminder before the trial starts. Show dates, then keep the promise.
- Put the trial on the long plan only, and say "no trial" above the monthly one.

Fits: Learning, health and habit apps, where the result shows up after weeks of use.

## See also

- [Nine paywalls side by side](comparison.md)
- [Tinder](tinder.md)
- [Higgsfield](higgsfield.md)
- [The screens and the other six teardowns in Day Zero Kit](https://alla.studio/kit) (paid, $84)

---

By [Alla Kuchynskaya](https://alla.studio/about), senior product designer, 12+ years in startups. Free to quote and reuse with a link ([CC BY 4.0](../LICENSE-CONTENT.md)). Not affiliated with Duolingo.
