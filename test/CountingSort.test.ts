import assert from 'assert';
import { CountingSort } from '../src/code/algorithms/CountingSort';

describe('CountingSort - Casos extremos', () => {
    it('ordena lista descendente (peor caso Lomuto)', () => {
        console.time('descendente');
        const sorter = new CountingSort();
        const array = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
        sorter.sort(array);
        assert.deepStrictEqual(array, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
        console.timeEnd('descendente');
    });

    it('ordena lista ya ordenada ascendente', () => {
        console.time('ascendente');
        const sorter = new CountingSort();
        const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        sorter.sort(array);
        assert.deepStrictEqual(array, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
        console.timeEnd('ascendente');
    });

    it('ordena lista con elementos repetidos', () => {
        console.time('repetidos');
        const sorter = new CountingSort();
        const array = [5, 3, 8, 5, 2, 5, 1, 7, 5];
        sorter.sort(array);
        assert.deepStrictEqual(array, [1, 2, 3, 5, 5, 5, 5, 7, 8]);
        console.timeEnd('repetidos');
    });

    it('ordena lista aleatoria pequeña', () => {
        console.time('aleatoria');
        const sorter = new CountingSort();
        const array = [9, 1, 7, 3, 6, 2, 8, 4, 5];
        sorter.sort(array);
        assert.deepStrictEqual(array, [1, 2, 3, 4, 5, 6, 7, 8, 9]);
        console.timeEnd('aleatoria');
    });

    it('ordena lista con un solo elemento', () => {
        console.time('uno');
        const sorter = new CountingSort();
        const array = [42];
        sorter.sort(array);
        assert.deepStrictEqual(array, [42]);
        console.timeEnd('uno');
    });

    it('ordena lista vacía', () => {
        console.time('vacía');
        const sorter = new CountingSort();
        const array: number[] = [];
        sorter.sort(array);
        assert.deepStrictEqual(array, []);
        console.timeEnd('vacía');
    });

    it('ordena lista con todos los elementos iguales', () => {
        console.time('iguales');
        const sorter = new CountingSort();
        const array = [7, 7, 7, 7, 7, 7];
        sorter.sort(array);
        assert.deepStrictEqual(array, [7, 7, 7, 7, 7, 7]);
        console.timeEnd('iguales');
    });
});