export class InsertionSort {
    /**
     * @description Sorts by the insert sort algorithm
     * @complexity O(n) if the array is already sorted, O(n**2) in the average case and worst case
     * @param array {number[]}
     * @returns {void}
     */
    public sort(array: number[]): void {
        if (array.length < 2) return;
        for (let j = 1; j < array.length; j++) {
            const key = array[j]
            let i = j - 1
            while(i >= 0 && array[i] > key) array[i + 1] = array[i--];
            array[++i] = key
        }
    }
}