---
title: AI Investment Research Assistant
kind: featured
order: 6
date: Jun – Dec 2026
context: Personal project
summary: A Telegram bot, in Turkish, that answers questions about your portfolio with live prices, news and indicators. Every price and percentage it writes is checked against the data it fetched.
stack: [Python, Claude, Telegram, yfinance, CoinGecko, Docker]
skills: [Agents and tool use, Checking model output in code, Structured output, Docker, Python]
repo: https://github.com/alperella00/ai-investment-research-assistant
metric:
  value: 41% → 97%
  label: of news matches were about the right company or asset, before and after I rewrote the matching (165 headlines from one day)
problem: Ask a language model for a share price and it may answer from memory. Telling it not to in the prompt is a request, not a guarantee. The bot also pays for a model call on every news story it matches to a portfolio, and more than half of those matches were wrong.
flow:
  - { by: person, step: Ask a question, detail: Plain Turkish on Telegram }
  - { by: model, step: Choose the tools, detail: "Nine of them: prices, news, indicators, portfolio" }
  - { by: code, step: Fetch the data, detail: "Stocks, crypto, currencies, gold, news feeds" }
  - { by: model, step: Write the answer, detail: "Good and bad case, never buy or sell" }
  - { by: code, step: Check every figure, detail: "One rewrite, then a warning is attached" }
chart:
  title: News matches that were right
  note: "165 headlines, 63 stocks and other assets, 34 correct matches to find. The first version found 68% of those 34, the current one 91%."
  bars:
    - { label: First version, value: 41 }
    - { label: Current version, value: 97, main: true }
---

## Checking the numbers

The code collects every number the model was shown: tool results, the portfolio and the user's own question. It then looks for each price, percentage, amount and RSI value from the answer in that set, allowing for rounding and for Turkish or English number formats. If one is missing, the model gets the answer back once, with the missing figures named. If it still can't support them, the user sees which figures could not be verified.

It can't catch a real number attached to the wrong thing, such as today's price described as the 200-day average. One of the tests records that limit.

## Matching news to a portfolio

The first version searched for text anywhere inside a word. In Turkish that goes wrong quickly: ADA (Cardano) was found in "kadar" (until), ETH in "something", and the dollar in every story about a "million dollar" deal. The new rules match whole words, allow Turkish suffixes, and tell an amount in dollars from news about the dollar.

## Other bugs I found

- A news score of "7/10" was read as 10.
- The portfolio total added lira and dollars together.
- If the scoring call failed, the story was marked as seen and never came back.
- A new install could not answer at all, because the latest Claude SDK no longer accepts a setting the bot sends.

There were no tests before. There are 69 now, and they need no network or API key.

## Limits

- The headline test is small and covers one day. Claude wrote the labels and I still have to check them. About half of the headlines had been seen before the rules were written.
- The number check has been tested with scripted answers. I haven't measured how often it steps in with the real model.
- Prices can be about 15 minutes late, and the bot does not give investment advice.
