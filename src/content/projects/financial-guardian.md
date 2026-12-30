---
title: Financial Guardian
kind: featured
order: 5
date: Mar – Dec 2026
context: Personal project
summary: Tells people when their month is heading over budget, and when the money will run out. Code makes that call from their previous months. The model only writes the message.
stack: [TypeScript, Mastra, Zod, Python, scikit-learn]
skills: [Risk prediction, Backtesting, Agents and tool use, Checking model output in code, Structured output, TypeScript, Python]
repo: https://github.com/alperella00/financial-guardian-agent
metric:
  value: 97% → 10%
  label: of months that stayed within budget got a false alarm, before and after I tested it on real bank accounts. It now catches a third of overruns in time.
problem: A budget app that warns too often gets muted, and one that warns too late is useless. My first version looked at how fast money went out over the last two days. It passed its own six test scenarios. Then I ran it on real bank accounts, and it raised an alarm in almost every month.
flow:
  - { by: code, step: Look at past months, detail: "What was usually spent after today's date?" }
  - { by: model, step: Score the risk, detail: "Logistic regression with seven inputs" }
  - { by: code, step: Decide, detail: "Nothing to send, a warning or critical" }
  - { by: model, step: Write the message, detail: The language model only does the wording }
  - { by: code, step: Check the figures, detail: "One retry, then a fixed text is used" }
  - { by: code, step: Send it once, detail: "Again only if it becomes critical" }
chart:
  title: Months within budget that got a false alarm (lower is better)
  note: "Fewer alarms also means fewer overruns caught. The first version caught 84.5% in time because it warned almost every month. The 80% rule caught 30.4% and the current version 34.2%, a median of seven days ahead."
  bars:
    - { label: "First version: pace of the last two days", value: 96.6 }
    - { label: "Simple rule: 80% of the budget is spent", value: 26.1 }
    - { label: Current version, value: 10.3, main: true }
---

## What went wrong at first

Two days of spending say little about how a month ends. Someone who paid rent on the 1st was told on the 2nd that the month was heading for 20,305 against a budget of 3,000. Someone who quietly overspent every month was told everything was on track.

Now each of the last six months gives one possible ending: what is spent so far, plus what that month cost after today's date. Rent that is already paid is not counted twice, and a bill due on the 25th is not forgotten. It also gives the user a reason they can check: "In 6 of your last 6 months, what you spent after this date would take you over budget."

## How I tested it

I used the Berka dataset, about a million anonymised transactions from a Czech bank in the 1990s, and replayed it day by day. The model was fitted on 30% of the accounts. The results come from the other 70%, 3,138 accounts.

When it does warn, the current version is right 65% of the time. The first version was right 33% of the time, which is about how often people went over budget anyway.

## What didn't help

- **Treating bills separately.** I detected recurring payments and handled them on their own. It made no difference on the tuning accounts (54.8% caught against 54.7%), so I took it out.
- **A stronger model.** With the same inputs and the same false alarm rate, gradient boosting caught 37.5% of overruns against 34.2% (cross-validation on the tuning accounts). I kept the small model because its reasoning can be shown to the user.

## Limits

- It misses two out of three overruns.
- The accounts are from the 1990s, with about three outgoing payments a month. Daily card spending may behave differently.
- The dataset has no budgets, so I set each one at 110% of the previous three months' average.
- I added one model input after the first run on the test accounts, because a scenario test showed the model staying silent when all six months pointed over budget. The numbers here are from the second version. The first caught 35.6% with the same rate of false alarms.
- The language model's wording was last evaluated on the earlier version.
