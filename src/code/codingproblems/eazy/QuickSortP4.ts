
class QuickSortP4 {
    /**
     * todo: Random or average of three for pivot
     * @description worst case O(n**2), average case O(n log n)
     */
    public quickSort(array: number[], start: number = 0, end: number = array.length - 1): void {
        if(start < end) {
            const pivot = this.partition(array, start, end);
            this.quickSort(array, start, pivot - 1);
            this.quickSort(array, pivot + 1, end);
        }
    }

    private partition(array: number[], start: number, end: number): number {
        const pivot = array[end];
        let i = start - 1;
        for (let j = start; j < end; j++) {
            if(array[j] < pivot) {
                this.swap(array, ++i, j);
            }
        }
        this.swap(array, ++i, end);
        return i;
    }

    private swap(array: number[], first: number, second: number): void {

        [array[first], array[second]] = [array[second], array[first]]
    }
    

    public test() {
        // Caso 1: Lista descendente (peor caso Lomuto)
        const test1: number[] = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
        this.quickSort(test1);
        console.log(test1);

        // Caso 2: Lista ya ordenada ascendente
        const test2: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        this.quickSort(test2);
        console.log(test2);

        // Caso 3: Lista con elementos repetidos
        const test3: number[] = [5, 3, 8, 5, 2, 5, 1, 7, 5];
        this.quickSort(test3);
        console.log(test3);

        // Caso 4: Lista aleatoria pequeña
        const test4: number[] = [9, 1, 7, 3, 6, 2, 8, 4, 5];
        this.quickSort(test4);
        console.log(test4);

        // Caso 5: Lista con un solo elemento
        const test5: number[] = [42];
        this.quickSort(test5);
        console.log(test5);

        // Caso 6: Lista vacía
        const test6: number[] = [];
        this.quickSort(test6);
        console.log(test6);

        // Caso 7: Lista con todos los elementos iguales
        const test7: number[] = [7, 7, 7, 7, 7, 7];
        this.quickSort(test7);
        console.log(test7);
    }
}

new QuickSortP4().test();