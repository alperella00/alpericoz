---
title: Pulsar
kind: featured
order: 3
date: Nov 2026
context: Personal project
summary: A voice coach for small groups practising English. It listens to one shared audio stream, works out who is speaking and how, and answers by name when someone talks to it.
stack: [Python, Gemini Live, WeSpeaker, Parakeet, MLX, ONNX]
skills: [Speech, Running models on a laptop, Python]
repo: https://github.com/alperella00/pulsar-group-voice-coach
metric:
  value: 96%
  label: of clean turns in real meeting recordings matched to the right one of three speakers
problem: Voice assistants are built for one person at a time. In a group, a coach has to know who just spoke, whether that sentence was meant for it, and when to stay quiet. Pulsar decides all of that on the laptop, before the speech model is involved.
flow:
  - { by: model, step: Find the speech, detail: Voice activity detection cuts the audio into turns }
  - { by: model, step: Name the speaker, detail: "Voice embeddings, or \"unknown\" when unsure" }
  - { by: model, step: Transcribe, detail: "Runs on the laptop, about 1 s per turn live" }
  - { by: code, step: Was that for me?, detail: "Rules for name, follow-ups and questions" }
  - { by: code, step: Write a coach note, detail: "Who is speaking, how they sound, what was said" }
  - { by: model, step: Reply out loud, detail: Gemini Live answers by name }
chart:
  title: Turns matched to the right speaker, from the easiest test to the hardest
  note: AMI meeting recordings with three enrolled speakers. The first two rows count the closest match. The last one also lets the system answer "unknown", which it did for 27% of turns; 8.4% got a wrong name.
  bars:
    - { label: "Detected turns of 2 s or more, one speaker", value: 98 }
    - { label: Clean turns cut from the reference, value: 96, main: true }
    - { label: "Every detected turn, end to end", value: 65 }
---

## Measured on real voices

Every stage was tested on recordings of real people: AMI meetings, LibriSpeech and my own voice. I used no synthetic speech, not even for quick checks. That is how the gap in the chart above came out. A number from clean audio says little about a real conversation with people talking over each other.

## What didn't work

- **Speed.** A reply starts 2.0 to 2.8 seconds after someone stops talking. My target was 1.5.
- **Overlapping speech.** In turns with more than one speaker, 45 of the 48 wrong names happened while two people were talking at once.
- **Asking the model to slow down.** The coach note asks for speech about 25% slower for someone who is struggling. The reply came out only about 7% slower.
- **Strangers.** Someone who never enrolled is taken for a group member about 10% of the time.

## Privacy

Voiceprints are biometric data, so they stay in memory and are never written to disk. The log keeps events and numbers, not transcripts, and only turns addressed to Pulsar leave the computer.

## Current state

Pulsar runs on recorded audio played in real time. Live microphone input and a proper enrolment step come next.
