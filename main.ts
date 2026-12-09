import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "Our meeting could have been an email, the email could have been a shrug, and the shrug somehow became a recurring calendar invite.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(joke);
