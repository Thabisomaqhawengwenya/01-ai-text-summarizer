// temperature-experiment.js — Project 01: AI Text Summarizer
// Compares OpenAI output at temperature=0 (deterministic) vs temperature=1 (creative).
// Run multiple times to observe consistency differences.

require("dotenv").config();
const OpenAI = require("openai");

if (!process.env.OPENAI_API_KEY) {
  console.error("Error: OPENAI_API_KEY is not set. Add it to your .env file.");
  process.exit(1);
}

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const TEXT = `
The history of the internet spans several decades. It began as ARPANET, a
US military research network in the late 1960s, which allowed computers to
communicate using packet-switching technology. In 1991, Tim Berners-Lee
invented the World Wide Web, enabling anyone to publish and access information
through browsers. The commercialization of the internet in the mid-1990s led
to the dot-com boom and bust. Social media emerged in the 2000s, connecting
billions of people. Today the internet underpins nearly every aspect of modern
life — from commerce and communication to education, entertainment, and
government. It has also created serious challenges around misinformation,
cybercrime, surveillance, and digital inequality.
`;

async function summarizeAt(temperature) {
  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    temperature,
    messages: [
      { role: "system", content: "Summarize in exactly 3 sentences." },
      { role: "user",   content: TEXT },
    ],
  });
  return response.choices[0].message.content;
}

async function runExperiment() {
  console.log("=== TEMPERATURE EXPERIMENT ===");
  console.log("Same text, same prompt — only temperature changes.\n");

  try {
    // Run each temperature twice to highlight consistency differences
    for (const temp of [0, 1]) {
      console.log(`--- Temperature: ${temp} ---`);
      for (let run = 1; run <= 2; run++) {
        const summary = await summarizeAt(temp);
        console.log(`Run ${run}: ${summary}`);
        console.log();
      }
    }

    console.log("=== OBSERVATIONS ===");
    console.log("Temperature 0: Output is nearly identical across runs — high determinism.");
    console.log("Temperature 1: Output varies noticeably across runs — more creative/varied.");
    console.log("\nFor summarization tasks, temperature 0 is preferred for consistent, reproducible output.");
    console.log("Temperature 1 may be useful when exploring different phrasings or creative writing.");
  } catch (err) {
    if (err.status === 401) {
      console.error("Error: Invalid API key.");
    } else if (err.status === 429) {
      console.error("Error: Rate limit or quota exceeded. Wait and try again.");
    } else {
      console.error("Error:", err.message);
    }
    process.exit(1);
  }
}

runExperiment();
