import { useId, useState, type CSSProperties, type ReactNode } from 'react';

export type ReminderOption = {
  id: string;
  /** "2 days before" */
  label: string;
  /** Real date of the reminder, already formatted: "Dec 20" */
  date: string;
};

type Props = {
  /** The headline repeats the choice: (o) => <>We will remind you <b>{o.label}</b> your trial ends</> */
  headline: (option: ReminderOption) => ReactNode;
  options: ReminderOption[];
  initialOption?: string;
  /** What happens after the trial, with the date and the full price. */
  terms: string;
  cta: string;
  /** Small label in the top corner: the name of the plan. */
  plan?: string;
  /** Your illustration. Without it the screen shows a bell. */
  art?: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClose?: () => void;
  /** Save the choice, then schedule the notification. Do not show this screen if you cannot send it. */
  onContinue: (option: ReminderOption) => void;
};

/**
 * Before a free trial starts, the user picks the day of the reminder.
 * It answers "they will charge me and I will forget" before the price comes up.
 *
 * Tested with React 18.3 and Tailwind 3.4. Colours are CSS variables from trial-reminder.css.
 * Put it in a parent with a height, for example 100dvh.
 */
export function TrialReminder({ headline, options, initialOption, terms, cta, plan, art, className = '', style, onClose, onContinue }: Props) {
  const name = useId();
  const [picked, setPicked] = useState(initialOption ?? options[0]?.id);
  const option = options.find((o) => o.id === picked) ?? options[0];
  if (!option) return null;

  return (
    <section style={style} className={`trial-reminder flex h-full flex-col overflow-y-auto bg-[var(--tr-bg)] text-[var(--tr-fg)] ${className}`}>
      <div className="flex flex-1 flex-col rounded-b-[36px] bg-[var(--tr-top)] px-5 pb-8 text-[var(--tr-top-fg)]">
        <div className="flex h-[68px] shrink-0 items-center justify-between">
          {onClose ? (
            <button type="button" onClick={onClose} aria-label="Close" className="-ml-2.5 flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          ) : <span />}
          {plan && <span className="rounded-full bg-[var(--tr-mark)] px-3 py-1.5 text-[12px] font-bold leading-none text-[var(--tr-top)]">{plan}</span>}
        </div>
        <h1 aria-live="polite" className="mx-auto max-w-[320px] pt-2 text-center text-[24px] font-bold leading-[1.25] [&_b]:text-[var(--tr-mark)]">{headline(option)}</h1>
        <div className="flex flex-1 items-center justify-center pt-8" aria-hidden="true">
          {art ?? (
            <span className="flex h-[148px] w-[148px] items-center justify-center rounded-full bg-[var(--tr-mark)] text-[var(--tr-top)]">
              <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 16.5V11a6 6 0 0112 0v5.5l1.5 2h-15l1.5-2zM10 20.5a2 2 0 004 0M12 3v2" /></svg>
            </span>
          )}
        </div>
      </div>

      <fieldset className="m-0 flex flex-col gap-2.5 border-0 px-5 pb-0 pt-6">
        <legend className="sr-only">When should we remind you?</legend>
        {options.map((o) => (
          <label key={o.id} className="flex min-h-[58px] cursor-pointer items-center gap-3 rounded-[16px] border-2 border-[var(--tr-line)] bg-[var(--tr-card)] px-4 transition-colors has-[:checked]:border-[var(--tr-accent)] has-[:checked]:bg-[var(--tr-soft)] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2">
            <input type="radio" name={name} value={o.id} checked={o.id === option.id} onChange={() => setPicked(o.id)} className="h-5 w-5 accent-[var(--tr-accent)]" />
            <span className="flex-1 text-[17px] font-bold">{o.label}</span>
            <span className="text-[15px] text-[var(--tr-muted)]">{o.date}</span>
          </label>
        ))}
      </fieldset>

      <footer className="px-5 pb-8 pt-5">
        <p className="m-0 pb-4 text-center text-[14px] leading-snug text-[var(--tr-muted)]">{terms}</p>
        <button type="button" onClick={() => onContinue(option)} className="flex h-[56px] w-full items-center justify-center rounded-full bg-[var(--tr-accent)] px-6 text-[17px] font-bold text-[var(--tr-accent-fg)] transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[.98] motion-reduce:transition-none">{cta}</button>
      </footer>
    </section>
  );
}
