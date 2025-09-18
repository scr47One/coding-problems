
class RandomizedQuickSort {
    quickSort(array: number[], low: number = 0, high: number = array.length - 1): void {
        if(low < high) {
            const mid = this.partition(array, low, high);
            this.quickSort(array, low, mid - 1 )
            this.quickSort(array, mid + 1, high )
        }
    }
    partition(array: number[], low: number, high: number): number {
        const random = this.getRandomIndex(low, high)
        this.swap(array, high, random);
        const pivot = array[high]
        let i = low - 1
        for (let j = low; j < high; j++) {
            if(array[j] < pivot) this.swap(array, ++i, j); 
        }
        this.swap(array, ++i, high);
        return i
    }
    getRandomIndex(min: number, max: number) {
        return Math.trunc(Math.random() * (max - min) + min)
    }
    swap(array: number[], first: number, second: number): void { 
        [array[first], array[second]] = [array[second], array[first]]
    }
    test() {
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

new RandomizedQuickSort().test()