// A dog reviews its human the way a diner reviews a restaurant:
// four stars, one complaint about bravery, and the reason it rebooks.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const rating = "★★★★☆";
const complaint = "He tells the vacuum 'we are not scared of you' from behind me";
const comeback =
  "yet I rebook nightly for the radiator corner and the left sock that always lands on my bed";

// Rating first, joke early, household detail last — Yelp shape, dog logic.
const line = `${rating} ${complaint}, ${comeback}.`;

function assertGate(text: string): void {
  if (text.trim().length === 0) throw new Error("entry must not be blank");
  if ([...text].length > 199) throw new Error(`entry too long: ${[...text].length}`);
  if (text.includes("\n")) throw new Error("entry must be a single line");
}

assertGate(line);

// The harness reads exactly this path; stdout mirrors it for local runs.
const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
console.log(line);
