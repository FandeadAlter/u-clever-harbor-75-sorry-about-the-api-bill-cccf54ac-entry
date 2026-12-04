import { mkdirSync, writeFileSync } from "node:fs";

const line = "Good news: tests pass. Bad news: I retried them 40,000 times and spent February.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
