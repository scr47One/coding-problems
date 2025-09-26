class CountingSortP3 {
    /**
     * @description Sort arrays by the counting sort algorithm
     */
    countingSort(array: number[]): void {
        let min: number = Math.min(...array),
        max: number = Math.max(...array);
        if( min < max) {
            const k = max - min + 1
            const count: number[] = Array(k).fill(0);

            for (let i = 0; i < array.length; i++) count[array[i] - min]++;
            for (let i = 1; i < count.length; i++) count[i] += count[i - 1];

            const output: number[] = Array(array.length);

            for (let i = array.length - 1; i >= 0; i--) {
                output[count[array[i] - min] - 1] = array[i];
                count[array[i] - min]--;
            }
            for (let i = 0; i < array.length; i++) array[i] = output[i];
        }
    }
    public test() {
        // Caso 1: Lista descendente (peor caso Lomuto)
        const test1: number[] = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
        this.countingSort(test1);
        console.log(test1);

        // Caso 2: Lista ya ordenada ascendente
        const test2: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        this.countingSort(test2);
        console.log(test2);

        // Caso 3: Lista con elementos repetidos
        const test3: number[] = [5, 3, 8, 5, 2, 5, 1, 7, 5];
        this.countingSort(test3);
        console.log(test3);

        // Caso 4: Lista aleatoria pequeña
        const test4: number[] = [9, 1, 7, 3, 6, 2, 8, 4, 5];
        this.countingSort(test4);
        console.log(test4);

        // Caso 5: Lista con un solo elemento
        const test5: number[] = [42];
        this.countingSort(test5);
        console.log(test5);

        // Caso 6: Lista vacía
        const test6: number[] = [];
        this.countingSort(test6);
        console.log(test6);

        // Caso 7: Lista con todos los elementos iguales
        const test7: number[] = [7, 7, 7, 7, 7, 7];
        this.countingSort(test7);
        console.log(test7);
    }
}

new CountingSortP3().test();