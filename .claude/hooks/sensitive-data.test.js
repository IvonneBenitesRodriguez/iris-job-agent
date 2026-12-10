const {findSensitiveData} = require('./sensitive-data');

describe('findSensitiveData',() => {
    test('detects a passport number', () => {
        const text  = 'My passport number is P23X01T87';
        const result =  findSensitiveData(text);
        expect(result).toEqual(['passport']);
    });
});
