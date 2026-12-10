const {findSensitiveData} = require('./sensitive-data');

describe('findSensitiveData',() => {
    test('detects a passport number', () => {
        const text  = 'My passport number is P23X01T87';
        const result =  findSensitiveData(text);
        expect(result).toEqual(['passport']);
    });

    test('does not flag a clean text', () => {
        const text = 'I am available from 23 January 2027';
        const result = findSensitiveData(text);
        expect(result).toEqual([]);
    });
});
