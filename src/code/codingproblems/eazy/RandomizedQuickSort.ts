
export class RandomizedQuickSort {
    /**
     * @param [high=array.length - 1], is the end of the subarray or array
     * @param [low=0] default 0, is the start of the subarray or array
     * @param array the collection of elements
     * @returns {void}
     */
    public quickSort(array: number[], low: number = 0, high: number = array.length - 1): void {
        if(low < high) {
            const mid = this.partition(array, low, high);
            this.quickSort(array, low, mid - 1 )
            this.quickSort(array, mid + 1, high )
        }
    }
    /**
     * @description Gets the pivot value from the array
     * @param array the current collection of elements where gets the pivot
     * @param high the final index of the collection
     * @param low the start index of the collection
     * @returns {number}
     */
    private partition(array: number[], low: number, high: number): number {
        this.swap(array, high, this.getRandomIndex(low, high));
        const pivot = array[high]
        let i = low - 1
        for (let j = low; j < high; j++) {
            if(array[j] < pivot) this.swap(array, ++i, j); 
        }
        this.swap(array, ++i, high);
        return i
    }
    /**
     * @description Get a random index value between the parameters
     * @param max the max or end value
     * @param min the min or start value
     * @returns {number} the random index
     */
    private getRandomIndex(min: number, max: number): number {
        return Math.trunc(Math.random() * (max - min + 1) + min)
    }

    /**
     * @description Interchange the elements in the array
     * @param array the current array
     * @param first first element
     * @param second second element
     * @returns {void}
     */
    private swap(array: number[], first: number, second: number): void { 
        [array[first], array[second]] = [array[second], array[first]]
    }
}
