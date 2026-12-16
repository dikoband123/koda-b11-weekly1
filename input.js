import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

export const inpt = createInterface({ input, output });

export async function askYesNo(question) {
  const answer = (await inpt.question(question)).trim().toLowerCase();
  return answer === "y" || answer === "ya";
}
