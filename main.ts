import fs from "node:fs";
const [entry] = fs.readdirSync("/input");
const data = fs.readFileSync("/input/" + entry);
for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  const letter = (byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122);
  if (letter) data[i] = byte ^ 32;
}
fs.writeFileSync("/output/" + entry.replace(".in", ".out"), data);
