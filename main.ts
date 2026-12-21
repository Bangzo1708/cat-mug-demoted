// The cat's official statement, delivered from the scene of the crime
// while sitting exactly where the mug used to be.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse: string =
  "I didn't knock your mug off the table; I demoted it to the floor for three weeks of hogging my sunbeam and never once apologizing — sentence served, no appeal.";

function deliver(line: string): void {
  const payload = line + "\n";
  try {
    writeFileSync("/output/entry.txt", payload, "utf8");
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== "ENOENT") throw err;
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", payload, "utf8");
  }
}

deliver(excuse);
