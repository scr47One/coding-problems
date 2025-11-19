import assert from 'assert';
import { BinarySearch } from '../src/code/algorithms/BinarySearch';

describe('BinarySearch - Casos extremos', () => {
    it('encuentra elemento en lista ordenada', () => {
        console.time('encontrar');
        const searcher = new BinarySearch();
        const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        const result = searcher.searchRecursively(array, 0, array.length - 1, 7);
        assert.strictEqual(result, 7);
        console.timeEnd('encontrar');
    });

    it('devuelve null si el elemento no existe', () => {
        console.time('no-existe');
        const searcher = new BinarySearch();
        const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        const result = searcher.searchRecursively(array, 0, array.length - 1, 42);
        assert.strictEqual(result, null);
        console.timeEnd('no-existe');
    });

    it('encuentra primer elemento', () => {
        console.time('primer');
        const searcher = new BinarySearch();
        const array = [1, 2, 3, 4, 5];
        const result = searcher.searchRecursively(array, 0, array.length - 1, 1);
        assert.strictEqual(result, 1);
        console.timeEnd('primer');
    });

    it('encuentra último elemento', () => {
        console.time('último');
        const searcher = new BinarySearch();
        const array = [1, 2, 3, 4, 5];
        const result = searcher.searchRecursively(array, 0, array.length - 1, 5);
        assert.strictEqual(result, 5);
        console.timeEnd('último');
    });

    it('funciona con lista vacía', () => {
        console.time('vacía');
        const searcher = new BinarySearch();
        const array: number[] = [];
        const result = searcher.searchRecursively(array, 0, array.length - 1, 10);
        assert.strictEqual(result, null);
        console.timeEnd('vacía');
    });

    it('funciona con lista de un solo elemento (existe)', () => {
        console.time('uno-existe');
        const searcher = new BinarySearch();
        const array = [42];
        const result = searcher.searchRecursively(array, 0, array.length - 1, 42);
        assert.strictEqual(result, 42);
        console.timeEnd('uno-existe');
    });

    it('funciona con lista de un solo elemento (no existe)', () => {
        console.time('uno-no-existe');
        const searcher = new BinarySearch();
        const array = [42];
        const result = searcher.searchRecursively(array, 0, array.length - 1, 7);
        assert.strictEqual(result, null);
        console.timeEnd('uno-no-existe');
    });

    it('prueba con arreglo muy grande (rendimiento)', function () {
        this.timeout(10000);
        console.time('grande');
        const searcher = new BinarySearch();
        const array = Array.from({ length: 1000000 }, (_, i) => i + 1); // [1, 2, ..., 1,000,000]
        const result = searcher.searchRecursively(array, 0, array.length - 1, 999999);
        assert.strictEqual(result, 999999);
        console.timeEnd('grande');
    });
});