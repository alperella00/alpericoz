---
title: Water Main Break Risk
kind: featured
order: 2
date: Nov 2026
context: Water AI Hackathon by Wilo and imece, team of three
summary: Ranks every water pipe in a city by how likely it is to break next year, so crews know which ones to inspect first.
stack: [Python, LightGBM, XGBoost, SHAP, Pandas]
skills: [Risk prediction, Backtesting, Python]
repoNote: The code is in a private team repository.
metric:
  value: 78.5%
  label: of the following year's breaks were in the 10% of pipes the model ranked riskiest (average over 2016–2025)
problem: A city usually learns that a pipe was weak when it breaks. Kitchener, Canada publishes its pipe inventory and break history, which makes it possible to ask which of its 16,214 pipes will break next year. Only about 66 do in a typical year, so the useful output is a ranking, not a yes or no.
flow:
  - { by: code, step: Build the history, detail: "One row per pipe per year, 348,487 rows, 0.55% with a break" }
  - { by: code, step: Hide the future, detail: Each test year sees only the years before it }
  - { by: model, step: Score the pipes, detail: LightGBM gives each pipe a break probability }
  - { by: code, step: Build two lists, detail: By pipe count for inspection and by length for renewal }
  - { by: person, step: Inspect or renew, detail: The city decides where crews go }
chart:
  title: Share of next year's breaks found in the riskiest 10% of pipes
  note: Walk-forward average, 2016–2025. ROC-AUC of the LightGBM model is 0.925.
  bars:
    - { label: Random choice, value: 11.2 }
    - { label: "Rule: broken before, will break again", value: 63.0 }
    - { label: "Lookup table: material, era, broken before", value: 77.4 }
    - { label: LightGBM, value: 78.5, main: true }
---

## Where the model earns its place

A plain lookup table comes close on the overall number. The difference shows on pipes that have never broken, which account for 39% of breaks. In the riskiest 5% of those pipes, the model finds 47% of the breaks, the table 43% and the "broken before" rule 6.5%.

## A test on data it had never seen

Trained on everything up to 2025, the model then ranked pipes for 2026. In the first ten months of that year there were 68 breaks, and 51 of them (75%) were in its riskiest 10%.

## The leak we left out

The inventory has a condition score for each pipe. Adding it nearly doubled the result on one measure, from 32.6% to 63.7%. That was too good, so we looked at pipes with a clean record at the start of 2016. The ones that would break later already had lower scores (6.5 on average, against 8.9 for the rest). The score had been updated after the breaks, so using it would have shown the model the future.

## What didn't help

We fixed the bar before looking: a change had to beat the current model by more than two standard errors on the validation years.

- **Soil and elevation data** did not pass. Clay soils do break pipes more often, but the model already picks that up from nearby breaks and the year a pipe was laid.
- **An LSTM** reading each pipe's break history did worse on every measure. It was a quick run with default settings, so the comparison favours LightGBM.

## Limits

The model overestimates the total number of breaks by 16%, and it is weakest on ductile iron pipes, where pressure and corrosion matter and the data has neither. It ranks pipes well, but most of the pipes it flags will not break in a given year.

## Data

Contains information licensed under the [Open Government Licence – The Corporation of the City of Kitchener](https://www.kitchener.ca/en/council-and-city-administration/open-data-licence.aspx).

## My part

I built the break risk model, its validation and the experiments above. My teammates worked on pump scheduling, leak detection and satellite imagery.
