import { readFileSync } from "fs";
import { isNumberInvalidPart1, isNumberInvalidPart2 } from "./helpers.ts";

const data = readFileSync("input.txt", "utf-8");

const ranges = data.split(',');

let total1 = 0;
let total2 = 0;

for(const range of ranges) {
    const [startRange, endRange] = range.split('-');

    for (let num = Number(startRange); num <= Number(endRange); num++) {
        if (isNumberInvalidPart1(String(num))) {
            total1 += Number(num);
        }
        if (isNumberInvalidPart2(String(num))) {
            total2 += Number(num);
        }
    }
}

console.log("Sum of invalid IDs (part1): ", total1);
console.log("Sum of invalid IDs (part2): ", total2);