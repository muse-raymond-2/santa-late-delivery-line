const fs = require("node:fs");
const line =
  "Sorry I'm late — your box said 'fragile', so the elves spent 3 rolls of bubble wrap on me instead, and I've been popping my way here since Tuesday.";
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
