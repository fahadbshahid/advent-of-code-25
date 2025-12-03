import { it, describe, expect } from 'vitest';
import { getLargestJoltOfBatteryBank,  getNSpacedMaximum, getTwelveJoltsMaximum } from "./helpers";

describe('getLargestJoldOfBatteryBank', () => {
    it('should return largest jolt in a bank of batteries', () => {
        const result1 = getLargestJoltOfBatteryBank('987654321111111');
        expect(result1).toEqual(98);

        const result2 = getLargestJoltOfBatteryBank('811111111111119');
        console.log(result2)
        expect(result2).toEqual(89);

        const result3 = getLargestJoltOfBatteryBank('234234234234278');
        expect(result3).toEqual(78);

        const result4 = getLargestJoltOfBatteryBank('818181911112111');
        expect(result4).toEqual(92);
    })
})

describe('getNSpacedMaximum', () => {
    it('should return proper 12 digits for 818181911112111', () => {
        const array = '818181911112111';

        const index1 = getNSpacedMaximum(array, 11, 0);
        expect(array[index1]).toEqual('8');

        const index2 = getNSpacedMaximum(array, 10, 1);
        expect(array[index2]).toEqual('8');

        const index3 = getNSpacedMaximum(array, 9, 3);
        expect(array[index3]).toEqual('8');

        const index4 = getNSpacedMaximum(array, 8, 5);
        expect(array[index4]).toEqual('9');

        const index5 = getNSpacedMaximum(array, 7, 7);
        expect(array[index5]).toEqual('1');

        const index6 = getNSpacedMaximum(array, 6, 8);
        expect(array[index6]).toEqual('1');

        const index7 = getNSpacedMaximum(array, 5, 9);
        expect(array[index7]).toEqual('1');

        const index8 = getNSpacedMaximum(array, 4, 10);
        expect(array[index8]).toEqual('1');

        const index9 = getNSpacedMaximum(array, 3, 11);
        expect(array[index9]).toEqual('2');

        const index10 = getNSpacedMaximum(array, 2, 12);
        expect(array[index10]).toEqual('1');

        const index11 = getNSpacedMaximum(array, 1, 13);
        expect(array[index11]).toEqual('1');

        const index12 = getNSpacedMaximum(array, 0, 14);
        expect(array[index12]).toEqual('1');
    })
})

describe('getTwelveJoltsMaximum', () => {
    it('should return 987654321111 for 987654321111111', () => {
        const array = '987654321111111';

        const result = getTwelveJoltsMaximum(array);
        expect(result).toEqual(987654321111);
    })
})