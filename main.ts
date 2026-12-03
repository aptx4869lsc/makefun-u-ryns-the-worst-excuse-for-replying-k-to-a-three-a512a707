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
  "I read your three paragraphs, underlined the part that needed an answer, and you sent back a letter grade.",
  "You hit send on a novel and K on a reply, like the effort was a typo.",
  "Three paragraphs, one K: you read the receipt, not the letter.",
  "You typed a whole essay and I typed one letter, and somehow I am the one who owes you an apology.",
  "K is what you send when you read the first line and bill the rest as unread.",
  "You wrote three paragraphs to be right; I wrote one letter to be done.",
  "K is a receipt for the three paragraphs you skimmed and the one you owe me.",
  "You sent a novel and got back a letter grade, and I am the one who failed the assignment.",
  "Three paragraphs of context, one letter of contempt: you read the first line and billed the rest as noise.",
  "K is what you send when you read enough to reply and not enough to answer.",
  "You wrote three paragraphs; I wrote one letter; the letter was the only one that read the paragraphs.",
  "K is not an answer, it is a receipt for the three paragraphs you never read.",
  "You sent a three-paragraph essay and I sent back a fire alarm, and somehow I am the rude one.",
  "Three paragraphs of effort, one letter of effort back: you read the first line and billed the rest as unread.",
  "K is a letter grade for a message you never read, and I am the one who failed."
];

function pick(input: string): string {
  if (!input) return lines[0];
  let h = 0;
  for (let i = 0; i < input.length; i++) h = (h * 31 + input.charCodeAt(i)) >>> 0;
  return lines[h % lines.length];
}

fs.mkdirSync(outputDir, { recursive: true });
const out = path.join(outputDir, "reply.txt");
fs.writeFileSync(out, pick(fs.readFileSync(path.join(inputDir, "message.txt"), "utf8").trim()) + "\n", "utf8");
