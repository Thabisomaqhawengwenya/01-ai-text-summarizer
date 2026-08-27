// summarizer.js — Project 01: AI Text Summarizer
// Summarizes any text in exactly 3 sentences using OpenAI.

require("dotenv").config();
const OpenAI = require("openai");

if (!process.env.OPENAI_API_KEY) {
  console.error("Error: OPENAI_API_KEY is not set. Add it to your .env file.");
  process.exit(1);
}

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SAMPLE_TEXT = `
Artificial intelligence is transforming every major industry on the planet.
In healthcare, AI systems can now detect cancers in medical images more accurately
than experienced radiologists. In finance, algorithms execute billions of trades
per second and detect fraud patterns invisible to human analysts. Transportation
is being disrupted by autonomous vehicles that use deep learning to navigate
complex environments. Education platforms use adaptive AI to personalise learning
paths for millions of students simultaneously. At the same time, concerns about
job displacement, algorithmic bias, data privacy, and the concentration of AI
power in the hands of a few large corporations are growing louder. Governments
worldwide are scrambling to draft regulation that balances innovation with
protection. The next decade will likely determine whether AI becomes humanity's
greatest collaborative tool or its most dangerous technology.
`;

/**
 * Summarizes the provided text in exactly 3 sentences.
 * @param {string} text - The text to summarize.
 * @param {number} temperature - Controls output randomness (0 = deterministic, 1 = creative).
 * @returns {Promise<string>} The 3-sentence summary.
 */
async function summarizeText(text, temperature = 0.7) {
  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    temperature,
    messages: [
      {
        role: "system",
        content: "Summarize in exactly 3 sentences.",
      },
      {
        role: "user",
        content: text,
      },
    ],
  });

  return response.choices[0].message.content;
}

// Main: run summarization and print the result
async function main() {
  try {
    console.log("Summarizing text...\n");
    const summary = await summarizeText(SAMPLE_TEXT);
    console.log("Summary (default temperature 0.7):");
    console.log(summary);
  } catch (err) {
    if (err.status === 401) {
      console.error("Error: Invalid API key.");
    } else if (err.status === 429) {
      console.error("Error: Rate limit or quota exceeded.");
    } else {
      console.error("Error:", err.message);
    }
    process.exit(1);
  }
}

main();
