import { mkdirSync, writeFileSync } from "node:fs";

// One original office-life joke: a single sentence, 1-199 characters,
// written to /output/entry.txt for the sealed scorer and the AI judge.
const parts = [
  "Our meeting could have been an email",
  "the email could have been a shrug",
  "and the shrug somehow became a recurring calendar invite.",
];
const joke = parts.join(", ");

if (joke.length < 1 || joke.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${joke.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(joke);
