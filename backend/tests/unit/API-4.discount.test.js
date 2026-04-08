import { calculateDiscountRate } from "../../working-functions/API-4.discount";

describe('calculateDiscountRate() - applies age/experience rules and caps discount at 20%', () => {
    test.each([
        ['D1', 30, 6, 10],
        ['D2', 24, 4, 0],
        ['D3', 25, 4, 5],
        ['D4', 24, 5, 5],
        ['D5', 40, 6, 15],
        ['D6', 30, 10, 15],
        ['D7', 40, 10, 20],
        ['D8', 55, 30, 20],
    ])('%s', (tc, age, experienceYears, discountRate) => {
        const result = calculateDiscountRate(age, experienceYears);
        expect(result).toEqual({ok: true, discountRate});
    });

    test.each([
        ['D9', -1 , 6],
        ['D10', 30, -2],
        ['D11', "30", 6],
        ['D12', 30, "6"],
        ['D13', 30.5, 6],
        ['D14', 30, 6.2],
        ['D15', undefined, 6],
        ['D16', 30, undefined],
    ])('%s invalid -> error', (tc, age, experienceYears)=>{
        const result = calculateDiscountRate(age, experienceYears);
        expect(result).toEqual({ ok: false, error: "there is an error"})
    });
});