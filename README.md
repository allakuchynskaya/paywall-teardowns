# Paywall teardowns

![Paywall teardowns: redrawn paywall screens of Tinder, Duolingo and Higgsfield](assets/cover.png)

Tinder prices every plan per week and sells one-off packs next to the subscription. Duolingo lets you pick the day of the trial reminder before it shows a price. Higgsfield repeats one discount on the home screen and the offer page.

Here are the three paywalls screen by screen, and a free skill that reviews yours. Made by [Alla Kuchynskaya](https://alla.studio), a senior product designer with 12+ years in startups.

## What is inside

| File | What you get |
|---|---|
| [Tinder](teardowns/tinder.md) | Three tiers priced per week, with packs next to them. 8 screens |
| [Duolingo](teardowns/duolingo.md) | A trial where you pick the day of the reminder. 5 screens |
| [Higgsfield](teardowns/higgsfield.md) | Bonus credits, and the same discount on the home screen and the offer page. 6 screens |
| [Nine paywalls side by side](teardowns/comparison.md) | Plus ElevenLabs, ChatGPT, LinkedIn, CapCut, Linktree and Flo |
| [paywall-review](skills/paywall-review/SKILL.md) | The skill for Claude Code, Cursor and other agents |
| [TrialReminder](components/README.md) | One free screen in React and Tailwind |
| [data](data) | The tables as CSV |

## Review your paywall

```bash
npx skills add allakuchynskaya/paywall-teardowns
```

Or copy `skills/paywall-review` into `~/.claude/skills`. Then give your agent a screenshot or the code and ask:

> Review my paywall

You get the main problem, up to three fixes with the actual text, ten checks and one test to run first. It names the source of every number, and it will not suggest fake timers or a hidden close button.

The first test was my own product, Reel Maker. The skill liked the price and said the headline "promises everything, names nothing". [The whole answer](examples/reel-maker.md).

## Three things I keep coming back to

1. **The plan has to be comparable.** Tinder shows every plan per week, so the difference is visible without maths. On iOS there is a catch: [Apple wants](https://developer.apple.com/app-store/subscriptions/) the amount that will be billed to be the most prominent price.
2. **The fear of a forgotten trial is part of the price.** Duolingo lets you pick the reminder day before it shows the plans. In RevenueCat's data [39.8% of 7-day trial cancellations](https://www.revenuecat.com/state-of-subscription-apps/) happen on day zero. For 3-day trials it is 55.4%.
3. **A person who says no still needs a door.** Tinder sells a pack, Duolingo has free learning with ads, Higgsfield gives free days for connecting a tool.

## One free screen

![TrialReminder in three themes](assets/trial-reminder.png)

The user picks the day of the reminder before the trial starts. React and Tailwind, no other dependency, three themes. [Code and usage](components/README.md).

## Where the facts come from

I took the notes from my own screenshots, captured on 2 December 2026. Prices and offers change by country, account and week. Benchmarks come from [Adapty, State of Paywalls 2026](https://adapty.io/state-of-paywalls-2026/), [Adapty, State of In-App Subscriptions 2026](https://adapty.io/state-of-in-app-subscriptions-report/) and [RevenueCat, State of Subscription Apps 2026](https://www.revenuecat.com/state-of-subscription-apps/). Where I only have an opinion, the text says "my observation".

There are no screenshots of the apps here: I redrew the key screens from my notes, the originals belong to their owners. This project is not affiliated with any of them. Found a mistake or a changed screen? Open an issue.

## The full kit

[Day Zero Kit](https://alla.studio/kit) is the paid version, $84: 56 paywall screens from nine apps in Figma, 37 React and Tailwind components, four themes and the other six teardowns.

I also design and code landing pages: from $1,500, from 3 days, the code is yours. [alla.studio/landing](https://alla.studio/landing)

## License

Code and the skill: [MIT](LICENSE). Texts, tables and pictures: [CC BY 4.0](LICENSE-CONTENT.md), reuse them with a link to this repository or alla.studio.
