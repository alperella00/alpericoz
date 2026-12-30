---
title: RM Decision Support
kind: featured
order: 1
date: Oct 2026
context: ING Hubs Agentic AI Hackathon, team of two
summary: Helps a private banking adviser prepare for a client meeting. It narrows 1,077 funds down to a short list that fits the client and drafts a briefing with a source for every claim.
stack: [Python, FastAPI, LangGraph, Claude, Chroma, React]
skills: [Agents and tool use, Checking model output in code, Structured output, RAG, APIs, React, Python]
repo: https://github.com/ing-agenticai-hackathon/rm-karar-destek
metric:
  value: 71 → 0
  label: rule violations, from the model's first drafts to the briefings an adviser sees (15 fund briefs, 5 sample clients)
problem: Before a meeting, a relationship manager (RM) has to filter hundreds of funds by the client's risk profile, cash needs and currency preference, then read the fund documents and write talking points. A language model can read and write quickly, but it also invents numbers and misreads constraints, which is not acceptable when the output is about someone's money.
flow:
  - { by: model, step: Read the client, detail: "Turns free-text notes into settings from a closed list, each with a quote" }
  - { by: code, step: Check the reading, detail: Rejects made-up quotes and contradictions }
  - { by: code, step: Filter and score, detail: "1,077 funds, ranked within their own risk class" }
  - { by: model, step: Question the result, detail: Looks for weak spots and writes them as questions }
  - { by: person, step: Pick the funds, detail: The adviser chooses from the short list }
  - { by: model, step: Write the briefing, detail: Searches the fund documents for missing facts }
  - { by: code, step: Check every sentence, detail: "Up to two rewrites, then it is flagged" }
  - { by: person, step: Approve, detail: Nothing reaches the client before this }
shot:
  src: ../../assets/rm-questions.png
  alt: Adviser screen in Turkish. A panel lists questions about the suggested funds, the first one asking whether the client accepts a 47.6% drop in one fund.
  caption: The questioning step on the adviser's screen (in Turkish). Its first question is whether the client can accept a fund that dropped 47.6% from its peak within the past year.
---

## How it was tested

The rule check reads the raw market data directly instead of reusing the filtering code. Across five sample clients, none of the suggested or short-listed funds broke a client rule, and five repeated runs gave the same result each time. The repository has 202 automated tests, many of which feed the checks deliberately wrong model answers to see whether they get caught.

## What went wrong along the way

- **The model read a sentence backwards.** "Short-term cash need should not be assumed" became a constraint against illiquid funds, and candidates fell from 644 to 191. Adding a rule to the prompt did not fix it. A contradiction check in code did.
- **Aggressive clients were offered money market funds.** With high interest rates, those funds won on score alone. Funds now compete only within their own risk class, and the client's profile decides which classes go in.
- **Missing data was rewarded.** A new fund with one month of returns ranked first, because the weight of its missing criteria moved to the ones it had. Funds with missing data are now listed as "could not be evaluated".

## Limits

The scoring weights are expert judgement. There was no history of past recommendations and outcomes to validate them against. The model's reading of free text also varies a little: over three repeats, the suggested basket stayed the same for four of the five clients.

## My part

I worked mainly on the decision engine: filtering, scoring, the model portfolio, non-fund products, the step that reads client notes and the one that questions the result. My teammate built the document search and the web interface, and most of the briefing agent.
