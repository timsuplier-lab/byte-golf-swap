// Byte Golf Swap Pairs - make.fun entry
import * as fs from "fs";
const f = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + f, "utf8");
const lines = text.split("\n");
if (lines.length && lines[lines.length - 1] === "") lines.pop();
const out = lines.map((line) => {
  const a = [...line];
  for (let i = 0; i + 1 < a.length; i += 2) [a[i], a[i + 1]] = [a[i + 1], a[i]];
  return a.join("");
});
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/" + f.replace(/\.in$/, ".out"), out.join("\n") + "\n");
