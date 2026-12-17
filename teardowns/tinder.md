# How Tinder sells subscriptions: paywall teardown

Tinder sells three subscription tiers, prices every plan per week and sells Super Likes and Boosts next to them. Eight screens, two ways in: the Likes tab and the profile.

I took these notes from my own screenshots, captured on 2 December 2026. Prices and offers change by country, account and week. No screenshots of the app: I redrew the key screens from my notes, the originals belong to the app.

## The path

```mermaid
flowchart LR
  A([Opens the app]) --> S1[Likes tab with a countdown]
  S1 --> D1{Taps the Gold banner?}
  D1 -- No --> X1([Waits for the next drop])
  D1 -- Yes --> S2[Three tiers, one feature list]
  S2 --> D2{Plus or Gold?}
  D2 -- Plus --> S3[Paywall: price per week]
  D2 -- Gold --> S5[Same layout, new headline]
  S3 --> S4[Bar names the plan and the total]
  S4 --> P([Subscribed])
  S5 --> P
  S6[Super Like packs] -- Pack --> P2([Bought a pack])
  S6 -- Gold --> S5
  C([Opens the profile]) --> S8[Banner and three tiles]
  S8 --> S7[Boosts sheet]
  S8 --> S6
  S8 --> S2
  S7 --> P3([Bought Boosts])
```

## Screen by screen

![Tinder, four key screens redrawn: Likes tab with a countdown, Plus paywall priced per week, Gold paywall, Super Likes packs](../assets/tinder-screens.png)

### 1. Likes tab with a countdown

The Likes tab shows a countdown to the next drop of likes and one line: do not wait, see all your Likes now with Gold. A Gold banner stays above the tab bar.

**Why it matters.** In Adapty's data 38% of subscription revenue starts at paywalls shown after the first session. This one sits in a tab people open anyway. ([Adapty, State of Paywalls 2026](https://adapty.io/state-of-paywalls-2026/))

### 2. Three tiers, one feature list

Subscriptions opens a carousel of three tiers. The feature list is the same for all three, with a lock on what the current tier lacks.

**Why it matters.** 48% of the 100 top paywalls Adapty reviewed use a feature checklist. The locks turn this one into a comparison. ([Adapty, State of Paywalls 2026](https://adapty.io/state-of-paywalls-2026/))

### 3. Paywall: price per week

The headline names one feature. Plans scroll sideways: 1 week at €8.99, 1 month at €4.25 a week with a 53% saving tag, 6 months at €2.04 a week. Every price is per week.

**Why it matters.** Weekly plans bring 62% of subscription revenue in Adapty's data. Only 4% of the top paywalls break the annual price down per week, so Tinder is the exception here. ([Adapty, State of Paywalls 2026](https://adapty.io/state-of-paywalls-2026/))

**Careful on iOS.** Apple asks that the amount that will be billed is the most prominent price in the purchase flow, and that a per-week breakdown stays smaller and in a subordinate position. ([Apple, Auto-renewable subscriptions](https://developer.apple.com/app-store/subscriptions/)) If you copy this layout, make the full price the bigger one.

### 4. The total is on the button from the start

The button says Continue, €16.99 total. That is the 1 month plan, even while the card in the middle of the screen is 1 week. After the feature list the button turns into a bar that names the plan: 1 Month, €16.99 total.

**Why it matters.** The weekly price sells, and the full amount is always in view. On the first view, though, the button does not say which plan it charges for. I would put the plan name on it. My observation, I found no public benchmark.

### 5. Gold: same layout, new headline

The next tier reuses the paywall. A new headline about seeing who likes you, and 6 months marked Best Value at €3.42 a week with a 76% saving tag.

**Why it matters.** One layout serves both tiers, only the headline and the prices change. Plus sells rewinds, Gold sells seeing who likes you. My observation.

### 6. Super Likes sold in packs

Three packs of 3, 15 and 30 Super Likes, with 23% and 42% saving tags. Under them one more row: or get Gold, which includes 2 free Super Likes a week.

**Why it matters.** The 30 pack is preselected, €80.99 in total. That is more than the €16.99 month of Plus, so the pack is a second way to pay, not a cheaper one. The pack screen offers the subscription as the other way to get the same thing. My observation.

### 7. Boosts in a bottom sheet

A sheet lists Boosts with 1 left and Primetime Boosts with 0 left. One button: Get more Boosts.

**Why it matters.** The zero does the selling. There is no price until the next tap. My observation.

### 8. Profile: banner and three tiles

On the profile a Gold banner sits above three tiles: Super Likes, Boosts, Subscriptions. Each opens its own purchase screen.

**Why it matters.** Every way to pay is one tap from the profile. My observation.

## What to take from it

- Show every plan in the same unit, so plans compare at a glance. On iOS keep the full amount the biggest price on the screen.
- Sell where the user hits a limit: a countdown, a lock, a zero.
- Give people who will not subscribe something to buy once, with the subscription next to it.

Fits: Dating, social and content apps, where people see the value in the first minutes.

## See also

- [Nine paywalls side by side](comparison.md)
- [Duolingo](duolingo.md)
- [Higgsfield](higgsfield.md)
- [The screens and the other six teardowns in Day Zero Kit](https://alla.studio/kit) (paid, $84)

---

By [Alla Kuchynskaya](https://alla.studio/about), senior product designer, 12+ years in startups. Free to quote and reuse with a link ([CC BY 4.0](../LICENSE-CONTENT.md)). Not affiliated with Tinder.
