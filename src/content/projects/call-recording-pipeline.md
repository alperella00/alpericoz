---
title: Call Recording Pipeline
kind: featured
order: 4
date: Nov 2026
context: Solo project
summary: Turns Turkish call centre recordings into booked meetings and filed complaints for several companies at once, without losing a call when a service goes down.
stack: [Python, PostgreSQL, FastAPI, ElevenLabs Scribe, Claude, Docker]
skills: [Structured output, Speech, APIs, Databases, Queues and retries, Docker, Python]
repo: https://github.com/alperella00/call-recording-pipeline
metric:
  value: 21/21
  label: calls finished with no duplicate bookings, after every worker was killed mid-run and restarted
problem: The pipeline depends on speech-to-text, a language model and a customer's CRM, and all three fail now and then. A call must not disappear when that happens, and a customer must not end up with two bookings because a reply got lost.
flow:
  - { by: code, step: Queue the call, detail: Identical re-uploads are linked to the original }
  - { by: model, step: Transcribe, detail: Agent and caller on separate channels }
  - { by: code, step: Mask personal data, detail: "Names, phone, card and ID numbers" }
  - { by: model, step: Extract the request, detail: "A meeting, a complaint, both or neither" }
  - { by: code, step: Write to the CRM, detail: One booking per call }
---

## Breaking it on purpose

A script starts the whole system against a CRM that times out, returns errors and drops replies. It then breaks one more thing at a time and checks every call afterwards.

| What broke | What happened |
|---|---|
| Two of three workers killed, one while writing to the CRM | 21/21 finished, no duplicates |
| Every worker killed with 12 calls unfinished | 21/21 after restart, no duplicates |
| CRM stopped halfway | 13 calls stopped with the reason recorded; 21/21 after resuming |
| Speech-to-text key stopped working after 5 calls | 15 calls stopped; resuming picked up exactly those 15 |
| Our database deleted, CRM kept | Nothing booked twice |

## How it avoids double bookings

Each CRM request is saved in the database before it is sent, together with an idempotency key. If a worker dies or the reply is lost, the next attempt sends the same bytes with the same key, so the CRM recognises it.

## Keeping companies apart

Separation is enforced in PostgreSQL with row-level security, not only in the application code. If no company is set, a query returns nothing. The API's own database role cannot read raw transcripts.

## Limits

- Phone numbers that the transcript spells out as words are not masked yet.
- Without the language model, the rule-based fallback misses requests phrased in unusual ways.

The recordings belong to a private company, so they are not in the repository. There are 187 tests.
