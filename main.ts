// Funniest "I'm Not a Robot" Proof Wins
// make.fun bounty entry: a program that writes one line to /output/entry.txt.
//
// The line itself is the entry, so the program holds it as a fixed string
// and writes it out byte for byte on every run. Nothing is random, nothing
// is read from the network, and two runs produce identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I burned the toast, blamed the toaster, ate it anyway, and now I am typing this with crumbs on my keyboard and absolutely no regrets.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
