import fs from "fs";
import path from "path";

const labels = ["Genre", "Short Description", "Tropes & Story Elements", "Themes", "Mature Themes & Content Notes", "Reading Experience"];
const simple = (t) => t.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "");

// Reads the text files in data/summaries and returns the sections for one book.
export function getDetails(title) {
  const dir = path.join(process.cwd(), "data/summaries");
  const text = fs.readdirSync(dir).map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n---\n");
  for (const block of text.split(/^\s*---\s*$/m)) {
    const name = block.match(/^[#* ]*\d+\.\s*(.+?)[* ]*$/m)?.[1];
    if (!name || !simple(name).startsWith(simple(title).slice(0, 18))) continue;
    const parts = block.split(new RegExp(`^[#* ]*(${labels.join("|")})[* ]*:?[* ]*`, "m"));
    const sections = [];
    for (let i = 1; i < parts.length; i += 2) sections.push([parts[i], parts[i + 1].trim()]);
    return sections;
  }
  return [];
}
