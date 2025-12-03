import { readFileSync } from "fs";
import { getLargestJoltOfBatteryBank, getTwelveJoltsMaximum } from "./helpers.ts";

const data = readFileSync("input.txt", "utf-8");

const banks = data.split(/\r?\n/);

let totalMaxJoltage = 0;
let twelveMaxJoltage = 0;

for (const bank of banks) {
    totalMaxJoltage += getLargestJoltOfBatteryBank(bank);
    twelveMaxJoltage += getTwelveJoltsMaximum(bank);
}

console.log("puzzle1: ", totalMaxJoltage);
console.log("puzzle2: ", twelveMaxJoltage);