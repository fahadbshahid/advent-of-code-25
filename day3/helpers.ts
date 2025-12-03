export const getLargestJoltOfBatteryBank = (bank: string) => {
    const maxIndex = getNSpacedMaximum(bank, 1, 0);
    let twoDigitMax = 0;

    for (let j = maxIndex + 1; j < bank.length; j++) {
        twoDigitMax = Math.max(twoDigitMax, Number(bank[maxIndex])*10 + Number(bank[j]));
    }
    return twoDigitMax;
}

export const getNSpacedMaximum = (bank: string, n: number, start: number) => {
    let maxIndex = start;
    for (let i = start; i < bank.length - n; i++) {
        if (Number(bank[maxIndex]) < Number(bank[i])) {
            maxIndex = i;
        }
    }
    return maxIndex;
}

export const getTwelveJoltsMaximum = (bank: string) => {
    const BATTERY_SIZE = 12;

    let jolt = 0;

    let preVal = 0;
    for (let battery = BATTERY_SIZE -1; battery >= 0; battery--) {
        const val = getNSpacedMaximum(bank, battery, battery === BATTERY_SIZE - 1 ? preVal : preVal+1);
        jolt = (jolt*10) + Number(bank[val]);
        preVal = val;
    }

    return jolt;
}