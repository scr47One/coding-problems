class InsertionSortP4 {
    /**
     * @description Sort by the insert sort algorithm
     * @complexity O(n) if the array is already sorted, O(n**2) if the array is sort inverted
     * @param array
     */
    insertionSort(array: number[]): void {
        for (let j = 1; j < array.length; j++) {
            const key = array[j]
            let i = j - 1
            while(i >= 0 && array[i] > key) {
                array[i + 1] = array[i--]
            }
            array[++i] = key
        }
    }
    public test(): void {
        // Caso 1: Lista descendente (peor caso O(n**2))
        const test1: number[] = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
        this.insertionSort(test1);
        console.log(test1);

        // Caso 2: Lista ya ordenada ascendente
        const test2: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        this.insertionSort(test2);
        console.log(test2);

        // Caso 3: Lista con elementos repetidos
        const test3: number[] = [5, 3, 8, 5, 2, 5, 1, 7, 5];
        this.insertionSort(test3);
        console.log(test3);

        // Caso 4: Lista aleatoria pequeña
        const test4: number[] = [9, 1, 7, 3, 6, 2, 8, 4, 5];
        this.insertionSort(test4);
        console.log(test4);

        // Caso 5: Lista con un solo elemento
        const test5: number[] = [42];
        this.insertionSort(test5);
        console.log(test5);

        // Caso 6: Lista vacía
        const test6: number[] = [];
        this.insertionSort(test6);
        console.log(test6);

        // Caso 7: Lista con todos los elementos iguales
        const test7: number[] = [7, 7, 7, 7, 7, 7];
        this.insertionSort(test7);
        console.log(test7);
    }
}

new InsertionSortP4().test()