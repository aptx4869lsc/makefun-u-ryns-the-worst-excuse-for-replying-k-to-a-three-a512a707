import fs from "node:fs";
import path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = "/output";

const lines = [
  "You spent four minutes on that message and I spent four characters on you.",
  "K is not an answer; it is a receipt for the three paragraphs you never read.",
  "You got a novel and sent back a fire alarm.",
  "Three paragraphs of effort, one letter of effort back.",
  "You wrote a thesis and I sent a parking ticket.",
  "You typed three paragraphs and I typed the period at the end of them.",
  "K is what you send when you want credit for reading without doing it.",
  "I read your three paragraphs; you read my K and called it conversation.",
  "You wrote a novella and I sent back the word count.",
  "Three paragraphs to you, one keypress to me, and somehow I am the rude one.",
  "K is the sound of a door closing on three paragraphs.",
  "You wrote a cover letter and I sent a stamp.",
  "K is not a reply; it is a shrug with a finger on it.",
  "I gave you three paragraphs and you gave me the last letter of my name.",
  "You wrote a novel and I sent back the table of contents.",
  "K is what you send when you want to say you replied.",
  "Three paragraphs of thought, one letter of thought back, and I am the one overthinking.",
  "You wrote a dissertation and I sent a receipt.",
  "K is the shortest review three paragraphs will ever get.",
  "You sent paragraphs; I sent a period, and somehow we are even.",
];

function pick(input: string): string {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return lines[Math.abs(h) % lines.length];
}

const raw = fs.existsSync(path.join(inputDir, "input.txt"))
  ? fs.readFileSync(path.join(inputDir, "input.txt"), "utf8")
  : "";
const text = pick(raw || "worst excuse");

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "reply.txt"), text + "\n");
fs.writeFileSync(path.join(outputDir, "reply.json"), JSON.stringify({ reply: text }, null, 2) + "\n");
