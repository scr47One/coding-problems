import assert from 'assert';
import { RandomizedQuickSort } from '../src/code/codingproblems/eazy/RandomizedQuickSort';

describe('RandomizedQuickSort - Casos extremos', () => {
    it('ordena números negativos', () => {
        console.time('negativos');
        const sorter = new RandomizedQuickSort();
        const array = [-5, -10, -3, -1, -7];
        sorter.quickSort(array);
        assert.deepStrictEqual(array, [-10, -7, -5, -3, -1]);
        console.timeEnd('negativos');
    });

    it('ordena números repetidos', () => {
        console.time('repetidos');
        const sorter = new RandomizedQuickSort();
        const array = [4, 2, 4, 2, 4, 2];
        sorter.quickSort(array);
        assert.deepStrictEqual(array, [2, 2, 2, 4, 4, 4]);
        console.timeEnd('repetidos');
    });

    it('ordena arreglo muy grande', () => {
        console.time('grande');
        const sorter = new RandomizedQuickSort();
        const array = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 100000));
        const expected = [...array].sort((a, b) => a - b);
        sorter.quickSort(array);
        assert.deepStrictEqual(array, expected);
        console.timeEnd('grande');
    });

    it('ordena arreglo ya ordenado', () => {
        console.time('ordenado');
        const sorter = new RandomizedQuickSort();
        const array = [1, 2, 3, 4, 5];
        sorter.quickSort(array);
        assert.deepStrictEqual(array, [1, 2, 3, 4, 5]);
        console.timeEnd('ordenado');
    });

    it('ordena arreglo en orden inverso', () => {
        console.time('inverso');
        const sorter = new RandomizedQuickSort();
        const array = [9, 7, 5, 3, 1];
        sorter.quickSort(array);
        assert.deepStrictEqual(array, [1, 3, 5, 7, 9]);
        console.timeEnd('inverso');
    });
});
