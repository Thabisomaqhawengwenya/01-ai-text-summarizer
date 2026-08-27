# Project 01 — AI Text Summarizer

> Status: **Done**

A Node.js CLI tool that summarizes long text into exactly 3 sentences using the OpenAI API. Also includes a temperature experiment that demonstrates how `temperature=0` produces consistent, deterministic output while `temperature=1` produces more varied, creative summaries.

---

## Files

| File | Purpose |
|---|---|
| `summarizer.js` | Core summarization tool — calls OpenAI with a fixed system prompt |
| `temperature-experiment.js` | Runs the same text at temp 0 and temp 1 (twice each) to compare outputs |
| `.env.example` | Safe template for your API key |
| `.gitignore` | Excludes `.env` and `node_modules` |

---

## Requirements

- Node.js v18+
- An OpenAI API key with available credits

---

## Setup

```bash
npm install
```

Create a `.env` file:
```env
OPENAI_API_KEY=sk-your-key-here
```

---

## Usage

**Run the summarizer:**
```bash
node summarizer.js
```

**Run the temperature experiment:**
```bash
node temperature-experiment.js
```

---

## Temperature Experiment Results

The experiment runs the same text at `temperature=0` and `temperature=1`, twice each.

| Temperature | Behaviour |
|---|---|
| `0` | Output is nearly identical across multiple runs — deterministic, factual, consistent |
| `1` | Output varies noticeably between runs — more creative phrasing, occasional reordering of ideas |

**Conclusion:** For summarization tasks requiring accuracy and reproducibility (e.g. academic or professional use), `temperature=0` is the better choice. `temperature=1` is useful when variety or creativity is desired — such as generating multiple different versions of a summary to choose from.

---

## How it Works

1. A fixed system prompt (`"Summarize in exactly 3 sentences."`) is sent alongside the user text.
2. The model returns exactly 3 sentences.
3. The `summarizeText(text, temperature)` function is reusable — it accepts any text and an optional temperature parameter.

---

## Key Learning

The system prompt is the most powerful tool for controlling AI output format. By instructing the model precisely (`"exactly 3 sentences"`), we get structured, predictable output regardless of how long or complex the input text is.
