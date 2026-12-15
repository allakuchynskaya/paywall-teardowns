# TrialReminder

One free screen: before the trial starts, the user picks the day of the reminder. The idea comes from [Duolingo's flow](../teardowns/duolingo.md), the screen is drawn from scratch.

Tested with React 18.3 and Tailwind 3.4. No other dependency. Copy both files into your project.

```tsx
import { TrialReminder } from './TrialReminder';
import './trial-reminder.css';

<div style={{ height: '100dvh' }}>
  <TrialReminder
    plan="Plus"
    headline={(o) => <>We will remind you <b>{o.label}</b> your trial ends</>}
    options={[
      { id: '2', label: '2 days before', date: 'Dec 20' },
      { id: '3', label: '3 days before', date: 'Dec 19' },
    ]}
    terms="Free until Dec 22, then $59.99 a year. Cancel anytime."
    cta="Start 7 days free"
    onClose={() => closePaywall()}
    onContinue={(o) => startTrial({ remindDaysBefore: Number(o.id) })}
  />
</div>
```

- Dates and the price are real and localized. Take them from your store or billing SDK.
- Ask for the notification permission after this screen, and have email as a fallback. A promised reminder that never comes is worse than none.
- Other colours: change the variables in `trial-reminder.css`, or set `data-theme="night"` or `data-theme="warm"` on a parent.
- Works from the keyboard: real radio buttons and a visible focus. Checked on screens from 320 px wide, text contrast is 5.1 or higher in all three themes.
