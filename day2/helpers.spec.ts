import { describe, it, expect } from "vitest";
import { areAllElementsEqual, divideArrayIntoChunks, isNumberInvalidPart1, isNumberInvalidPart2 } from './helpers';

describe('areAllElementsEqual', () => {
    it('should return true if all elements are equal', () => {
        const result = areAllElementsEqual(['1234', '1234', '1234'])
        expect(result).toBeTruthy();
    })

    it('should return false if all elements are not equal', () => {
        const result = areAllElementsEqual(['1234', '4321', '2143'])
        expect(result).toBeFalsy();
    })
})

describe('isNumberInvalidPart1', () => {
    it('should return true if number is invalid', () => {
        const result = isNumberInvalidPart1('1212')
        expect(result).toBeTruthy();

        const result1 = isNumberInvalidPart1('11')
        expect(result1).toBeTruthy();

        const result2 = isNumberInvalidPart1('123123')
        expect(result2).toBeTruthy();

        const result3 = isNumberInvalidPart1('12341234')
        expect(result3).toBeTruthy();
    })

    it('should return false if all number is not invalid', () => {
        const result = isNumberInvalidPart1('123123123');
        expect(result).toBeFalsy();
    })
})

describe('isNumberInvalidPart2', () => {
    it('should return true if number is invalid', () => {
        const result = isNumberInvalidPart2('121212')
        expect(result).toBeTruthy();

        const result1 = isNumberInvalidPart2('1111111')
        expect(result1).toBeTruthy();

        const result2 = isNumberInvalidPart2('123123')
        expect(result2).toBeTruthy();

        const result3 = isNumberInvalidPart2('123412341234')
        expect(result3).toBeTruthy();
    })

    it('should return false if all number is not invalid', () => {
        const result = isNumberInvalidPart2('12123123');
        expect(result).toBeFalsy();
    })
})

describe('divideArrayIntoChunks', () => {
    it('should return array divided into chunk size of 2', () => {
        const result = divideArrayIntoChunks('12121212', 2);
        expect(result).toEqual(['12','12','12','12']);
    })
    it('should return array divided into chunk size of 1', () => {
        const result = divideArrayIntoChunks('121212', 1);
        expect(result).toEqual(['1','2','1','2','1','2']);
    })
})