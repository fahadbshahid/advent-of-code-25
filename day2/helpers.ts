const isDivisible = (x: number, y: number) => {
    return x % y === 0;
}

export const areAllElementsEqual = (arr: string[]) => {
    const firstElement = arr[0];

    return arr.every((el) => el === firstElement);
}

export const divideArrayIntoChunks = (arr: string, chunkSize: number) => {
    const result = [];

    for (let i = 0; i < arr.length; i+=chunkSize) {
        result.push(arr.slice(i, i+chunkSize));
    }

    return result;
}

export const isEven = (num: number) => {
    return num % 2 === 0;
}

export const isNumberInvalidPart1 = (num: string) => {
    if (!isEven(String(num).length)) {
        return false;
    }
    const chunks = divideArrayIntoChunks(num, num.length/2);    
    return chunks[0] === chunks[1];
}

export const isNumberInvalidPart2 = (num: string) => {
    for (let sz = 1; sz <= num.length / 2; sz++) {
        if (!isDivisible(num.length, sz)) {
            continue;
        }
        const chunks = divideArrayIntoChunks(num, sz);
        
        if (areAllElementsEqual(chunks)) {
            return true;
        }
    }
    return false;
}