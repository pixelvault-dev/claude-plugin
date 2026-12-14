#!/usr/bin/env node
// Rewrites each skills/*/SKILL.md frontmatter to the keys Claude's plugin
// directory accepts from an organization that isn't Verified: name, description
// and a plain `arguments: [a, b]` list (from pixelvault-dev/skill's `args`
// entries). Other keys (homepage, metadata, disable-model-invocation) are
// dropped. The body after the frontmatter is left as it is.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

for (const dir of readdirSync("skills")) {
  const path = `skills/${dir}/SKILL.md`;
  const text = readFileSync(path, "utf8");
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) throw new Error(`${path}: no frontmatter`);
  const lines = match[1].split("\n");
  const name = lines.find((l) => l.startsWith("name: "));
  const description = lines.find((l) => l.startsWith("description: "));
  if (!name || !description) throw new Error(`${path}: needs single-line name and description`);
  const args = [];
  let inArgs = false;
  for (const line of lines) {
    if (/^\S/.test(line)) inArgs = line === "args:";
    const arg = inArgs && line.match(/^\s*- name:\s*([A-Za-z0-9_-]{1,64})\s*$/);
    if (arg) args.push(arg[1]);
  }
  const front = [name, description, ...(args.length ? [`arguments: [${args.join(", ")}]`] : [])];
  writeFileSync(path, `---\n${front.join("\n")}\n---\n${text.slice(match[0].length)}`);
}
