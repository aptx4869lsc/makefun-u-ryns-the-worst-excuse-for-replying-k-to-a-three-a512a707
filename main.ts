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
  "I read your three paragraphs and answered with the energy of a fridge light.",
  "You typed three paragraphs to say nothing; I typed one letter to say it back.",
  "K means I read every word and chose to answer with a doorbell.",
  "You poured three paragraphs into that message and I fished one letter out of the reply.",
  "Three paragraphs of you, one letter of me, and the letter is the whole review.",
  "You wrote three paragraphs like a deposition and I answered like a vending machine.",
  "K is the sound of your three paragraphs landing in an empty room.",
  "I read your three paragraphs and replied with the enthusiasm of a loading bar.",
  "You spent three paragraphs building a case and I closed it with one letter.",
  "Three paragraphs went out, one letter came back, and the letter is the verdict.",
  "You wrote three paragraphs and I answered with the effort of a kettle.",
  "K is what happens when three paragraphs meet a person who already left.",
  "I read all three paragraphs and sent back the smallest possible fire.",
  "You typed three paragraphs like a will and I answered like a stamp.",
  "Three paragraphs of buildup, one letter of shrug, and the shrug wins.",
  "You wrote three paragraphs and I replied with the energy of a photocopier.",
  "K is the receipt for three paragraphs I read and refused to match.",
  "You poured three paragraphs into that message and I answered with a doorbell.",
  "Three paragraphs of you, one letter of me, and the letter is the whole conversation.",
  "I read your three paragraphs and replied with the warmth of a spreadsheet.",
  "You wrote three paragraphs like a confession and I answered like a parking meter.",
  "K means I read every word and chose to answer with a receipt.",
  "Three paragraphs went in, one letter came out, and the letter is the review.",
  "You spent three paragraphs on that message and I spent one letter on the whole thing.",
  "I read your three paragraphs and sent back the energy of a fridge hum.",
  "You wrote three paragraphs like a novel and I answered like a stamp.",
  "K is the sound of three paragraphs landing on a person who already left.",
  "Three paragraphs of effort, one letter of effort back, and the letter is the whole verdict.",
  "You typed three paragraphs and I replied with the enthusiasm of a loading screen.",
  "I read your three paragraphs and answered with the smallest possible fire.",
  "You wrote three paragraphs like a deposition and I answered like a doorbell.",
  "K is the receipt for three paragraphs I read and refused to match.",
  "Three paragraphs went out, one letter came back, and the letter is the whole review.",
  "You poured three paragraphs into that message and I answered with a parking ticket.",
];

function pick(input: string): string {
  let h = 0;
  for (let i = 0; i < input.length; i++) h = (h * 31 + input.charCodeAt(i)) >>> 0;
  return lines[h % lines.length];
}

const inputFile = path.join(inputDir, "message.txt");
const raw = fs.existsSync(inputFile) ? fs.readFileSync(inputFile, "utf8") : "";
const text = raw.trim().length ? raw.trim() : "k";
const chosen = pick(text);

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "reply.txt"), chosen + "\n");
fs.writeFileSync(path.join(outputDir, "chosen.txt"), chosen + "\n");
console.log(chosen);
