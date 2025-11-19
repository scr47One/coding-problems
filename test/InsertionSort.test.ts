import assert from 'assert';
import { InsertionSort } from '../src/code/algorithms/InsertionSort';

describe('InsertionSort - Casos extremos', () => {
    it('ordena lista descendente (peor caso O(n**2))', () => {
        console.time('descendente');
        const sorter = new InsertionSort();
        const array = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
        sorter.sort(array);
        assert.deepStrictEqual(array, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
        console.timeEnd('descendente');
    });

    it('ordena lista ya ordenada ascendente', () => {
        console.time('ascendente');
        const sorter = new InsertionSort();
        const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        sorter.sort(array);
        assert.deepStrictEqual(array, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
        console.timeEnd('ascendente');
    });

    it('ordena lista con elementos repetidos', () => {
        console.time('repetidos');
        const sorter = new InsertionSort();
        const array = [5, 3, 8, 5, 2, 5, 1, 7, 5];
        sorter.sort(array);
        assert.deepStrictEqual(array, [1, 2, 3, 5, 5, 5, 5, 7, 8]);
        console.timeEnd('repetidos');
    });

    it('ordena lista aleatoria pequeña', () => {
        console.time('aleatoria');
        const sorter = new InsertionSort();
        const array = [9, 1, 7, 3, 6, 2, 8, 4, 5];
        sorter.sort(array);
        assert.deepStrictEqual(array, [1, 2, 3, 4, 5, 6, 7, 8, 9]);
        console.timeEnd('aleatoria');
    });

    it('ordena lista con un solo elemento', () => {
        console.time('uno');
        const sorter = new InsertionSort();
        const array = [42];
        sorter.sort(array);
        assert.deepStrictEqual(array, [42]);
        console.timeEnd('uno');
    });

    it('ordena lista vacía', () => {
        console.time('vacía');
        const sorter = new InsertionSort();
        const array: number[] = [];
        sorter.sort(array);
        assert.deepStrictEqual(array, []);
        console.timeEnd('vacía');
    });

    it('ordena lista con todos los elementos iguales', () => {
        console.time('iguales');
        const sorter = new InsertionSort();
        const array = [7, 7, 7, 7, 7, 7];
        sorter.sort(array);
        assert.deepStrictEqual(array, [7, 7, 7, 7, 7, 7]);
        console.timeEnd('iguales');
    });

    it('ordena arreglo muy grande (rendimiento)', function () {
        this.timeout(20000); // Aumenta el tiempo máximo para evitar errores en pruebas lentas
        console.time('grande');
        const sorter = new InsertionSort();
        const array = Array.from({ length: 20000 }, () => Math.floor(Math.random() * 100000));
        const expected = [...array].sort((a, b) => a - b);
        sorter.sort(array);
        assert.deepStrictEqual(array, expected);
        console.timeEnd('grande');
    });
});