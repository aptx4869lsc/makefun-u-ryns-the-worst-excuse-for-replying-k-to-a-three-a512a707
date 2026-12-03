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
  "I read your three paragraphs and replied with the energy of a vending machine.",
  "You poured your heart into three paragraphs and I replied with a doorbell.",
  "K is what you send when you want credit for reading and none for answering.",
  "You wrote a novel and I sent back a sticky note that says 'fine'.",
  "Three paragraphs of heart and I answered with the energy of a fridge light.",
];

const index = Number(process.argv[2] ?? "0");
const line = lines[Math.max(0, Math.min(lines.length - 1, index))];

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), line + "\n");
