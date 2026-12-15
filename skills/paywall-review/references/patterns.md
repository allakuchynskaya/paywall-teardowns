# Patterns and numbers

Notes from the paywalls of nine apps, taken from screenshots captured on 2 December 2026 by Alla Kuchynskaya, plus public benchmarks. Observations have no number behind them and say so.

## Contents

- Numbers you can quote
- Store rules for the price and the screen
- Path 1: Tinder, tiers and packs
- Path 2: Duolingo, trial with a reminder
- Path 3: Higgsfield, discount and credits
- Nine paywalls side by side

## Numbers you can quote

Adapty, State of Paywalls 2026: App Store data, October 2025 to September 2026. "Top paywalls" means 100 top iOS paywalls reviewed by hand: that shows what is common, not what works. https://adapty.io/state-of-paywalls-2026/

| Check | Number | What it means |
|---|---|---|
| Entry | 0.85% against 0.23% | Views that turn into a paid subscription in the typical app: paywall in onboarding against later in the app |
| Entry | 93% | First purchases made on the day of install |
| Entry | 38% | Subscription revenue that starts at paywalls after the first session. Keep both |
| Plans | 62% | Top paywalls that show two plans |
| Plans | 62% of revenue | Comes from weekly plans across all apps. Health & Fitness is the opposite: 62% of its revenue comes from annual plans |
| Default | 67% | Top paywalls that preselect the annual plan |
| Default | 90% against 46% | Buyers who keep the preselected plan: weekly against annual |
| Price | 62% | Top paywalls that show the full annual price |
| Price | 4% | Top paywalls that break the annual price down per week |
| Trial | 66% | Top paywalls that offer a trial |
| Trial | 4.72% | Paywall views that start a trial in the typical app with trials. In the US 6.94% |
| Trial | 3 and 7 days | 3-day trials convert better on weekly plans, 7-day trials on monthly and annual |
| Trial | 74% against 37% | Top paywalls with a reassurance line near the button: with a trial against without one |
| Button | 83% | Top paywalls with a trial that name it on the button |
| Way out | 90% | Apps that show the close button right away |
| Way out | 8 to 15% | Conversion lift in the A/B tests that won with a short delay before the close button. These are winning tests only. A delay of a few seconds is a trade-off to test, a hidden button is not |
| Proof | 27% | Top paywalls with social proof |
| Next door | 4% | Apps that show another paywall right after the first is closed. It converts at 0.88 of the main one in the same app |
| Discounts | 90%, 70%, 46% | Six-month revenue against full price: discount up to 30%, 31 to 60%, over 60% |

Adapty, State of In-App Subscriptions 2026. Share of A/B tests that raised LTV: localization 62%, trial 60%, plan duration 59%, number of plans 57%, price 46%, visuals or text only 35%. Only 6.9% of subscriptions are sold with a discount. https://adapty.io/state-of-in-app-subscriptions-report/

RevenueCat, State of Subscription Apps 2026. Cancellations on day zero: 55.4% for 3-day trials, 39.8% for 7-day trials, 35.7% for 14-day trials. Median trial to paid: 25.5% for trials of 4 days or less, 37.4% for 5 to 9 days, 42.5% for 17 to 32 days. https://www.revenuecat.com/state-of-subscription-apps/

On annual and monthly plans both reports point to longer trials. They differ on weekly plans: Adapty sees 3 days win there, RevenueCat's medians rise with length but are not split by plan. Say so and suggest a test.

## Store rules for the price and the screen

Apple, Auto-renewable subscriptions (https://developer.apple.com/app-store/subscriptions/):

- The amount that will be billed must be the most prominent price in the purchase flow. A per-week or per-month breakdown and the saving are allowed, smaller and in a subordinate position.
- For a trial, show how long it lasts and the price billed after it.
- The sign-up screen needs the name and duration of the subscription, what the person gets, the full renewal price, and a way to sign in or restore purchases.
- The app and its App Store metadata need links to the Terms of Use and the Privacy Policy.

For reading and tapping:

- Text needs a contrast of at least 4.5:1, large text 3:1 ([WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)).
- A button needs a tap area of at least 44 by 44 pt ([Apple, Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)).

Rules change. Check the page before a release. Google Play has its own policy, look it up for Android.

## Path 1: Tinder, tiers and packs

For products where people see the value in the first minutes.

1. Likes tab with a countdown to the next free likes. One line offers to see them all now. A locked list that people open anyway.
2. Three tiers in a carousel with the same feature list. Locks show what the current tier lacks.
3. Plans scroll sideways: 1 week €8.99, 1 month €4.25 a week (saving 53%), 6 months €2.04 a week. Every price is per week.
4. The button shows the total from the start: Continue, €16.99 total. That is the 1 month plan, even while another card is in the middle. After the feature list it turns into a bar with the plan name.
5. Gold uses the same layout with a new headline about who likes you.
6. Super Likes in packs of 3, 15 and 30. The 30 pack is preselected, €80.99, more than a month of Plus. Under them, the subscription that includes two a week.
7. A sheet with what is left: 1 Boost, 0 Primetime Boosts. One button. No price yet.
8. Profile: a banner and three tiles, each opens its own purchase.

Take: one unit for every plan, the offer at a limit, a one-time purchase for people who will not subscribe.
Change on iOS: the weekly price is the one on the cards. By Apple's page the billed amount should be the more prominent one. Name the plan on the button.

## Path 2: Duolingo, trial with a reminder

For products where the result shows up after weeks.

1. The last onboarding question: paid (tagged Recommended) or free with ads.
2. A headline with a number, then five rows, free against paid. The button offers a free week.
3. "We will remind you": 2 or 3 days before the trial ends, with dates. The user picks.
4. Yearly individual and family plans with 7 days free. Monthly sits lower, under "no trial".
5. The store sheet repeats the trial, the yearly price and the date of the first charge.

Take: the choice feels like onboarding, the fear of a surprise charge is answered before the price, the trial is the reason to pick the year.
The reminder has to be sent. If the app cannot send it, do not offer it.

## Path 3: Higgsfield, discount and credits

For AI tools and anything sold by usage.

1. Sign-in: 50 bonus credits for a business email.
2. Home: a banner with 31% off, a countdown, Get Now.
3. Three days of unlimited use for connecting an AI assistant.
4. Offer page: the same discount and its deadline above the plans. Basic $5 a month, Pro annual $20 instead of $29.
5. Plan card: credits per month and a block of free generations on a named model.
6. Under the plans: community size, review cards, questions about credits.

Take: the same discount on the banner and on the offer page, rewards for useful actions, answers about credits next to the price.
The 31% is also the gap between monthly and annual billing, so it may not be a special price. The deadline has to be real. A timer that restarts on every visit misleads people.

## Nine paywalls side by side

"None" means it was not on the screens. Some accounts were already paid, so new users may see other offers.

| App | Offer starts | Choices | Tagged or preselected | Price display | Discount, urgency | Also sold |
|---|---|---|---|---|---|---|
| Tinder | Likes tab with a countdown, banner on the profile | 3 tiers, 3 periods in each | 1 month selected, Popular on 1 week, Best Value on 6 months | Per week for every period, the total on the button | Saving tags of 53% and 76% | Super Like packs, Boosts |
| ElevenLabs | Upgrade card in the account, purchase on the web | Free, Starter, Creator, Pro and up, monthly or yearly | Creator tagged Popular | Per month, yearly saves 2 months | First month $11 instead of $22, 30% off in the cancel flow | Extra credits, auto top-up |
| Duolingo | Last onboarding screen: paid or free | Individual, family, monthly | Paid plan tagged Recommended, individual yearly tagged Popular and selected | Per month next to the yearly total, €0.00 on the button | 7 free days on yearly plans only | None |
| ChatGPT | Upgrade card on top of Settings | 3 Pro tiers as price chips | No tag, one tier is always selected | Per month, the list shows only what the tier adds | None | None |
| LinkedIn | Profile views counter in the menu | 4 plans as tabs, 2 or 3 billing periods | The longest period tagged Recommended, monthly selected | €0 on the button, the price after the trial below | 1 month free, savings of 15% to 50% | None |
| CapCut | Plan card on the profile | Standard, Pro, Ultra and Teams, monthly or yearly | Ultra preselected | Full price for the period, repeated on the button | 39% off the first month of Ultra, 29% off the first year | Credits |
| Higgsfield | Banner with a countdown on the home screen | Basic and Pro, monthly or annual | Pro annual carries the discount tag | Struck price: $20 instead of $29 | Up to 31% off with a three-hour countdown | None |
| Linktree | Upgrade pill next to the profile | One plan first, then 3 in a carousel | Pro tagged Recommended, the first screen shows only Pro | Per month, amount due today at the button | Saving tags of 13% to 24% on annual | None |
| Flo | Gift card promo on the full screen, a card for the family plan in settings | Gift for 6 or 12 months | 12 months tagged best offer and preselected | One-time payment, no auto-renewal | None | Gift cards, 30 free days for a referral |
