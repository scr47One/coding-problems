import assert from 'assert';
import { RadixSort } from '../src/code/algorithms/RadixSort';

describe('RadixSort - Casos con números grandes (5 a 10 dígitos)', () => {
    it('ordena lista con números de 5 dígitos', () => {
        console.time('5-dígitos');
        const sorter = new RadixSort();
        const array = [54321, 12345, 98765, 67890, 23456];
        sorter.sort(array);
        assert.deepStrictEqual(array, [12345, 23456, 54321, 67890, 98765]);
        console.timeEnd('5-dígitos');
    });

    it('ordena lista con números de hasta 10 dígitos', () => {
        console.time('10-dígitos');
        const sorter = new RadixSort();
        const array = [
            9876543210,
            1234567890,
            5555555555,
            9999999999
        ];
        sorter.sort(array);
        assert.deepStrictEqual(array, [
            1234567890,
            5555555555,
            9876543210,
            9999999999
        ]);
        console.timeEnd('10-dígitos');
    });

    it('ordena lista aleatoria con números entre 5 y 10 dígitos', function () {
        this.timeout(15000);
        console.time('aleatoria-grande');
        const sorter = new RadixSort();
        const array = Array.from({ length: 50000 }, () => {
            const min = 10000; // 5 dígitos
            const max = 9999999999; // 10 dígitos
            return Math.floor(Math.random() * (max - min + 1)) + min;
        });
        const expected = [...array].sort((a, b) => a - b);
        sorter.sort(array);
        assert.deepStrictEqual(array, expected);
        console.timeEnd('aleatoria-grande');
    });
});