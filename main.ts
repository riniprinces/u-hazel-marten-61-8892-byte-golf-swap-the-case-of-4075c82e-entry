import fs from "node:fs";

for (const name of fs.readdirSync("/input")) {
  const text = fs.readFileSync("/input/" + name, "utf8");
  const swapped = text.replace(/[a-z]/gi, (letter) => {
    return letter < "a" ? letter.toLowerCase() : letter.toUpperCase();
  });
  fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", swapped);
}
