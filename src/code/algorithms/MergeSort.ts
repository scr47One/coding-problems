export class MergeSort {
    /**
     * @description Merge in halfs and compare the collection
     * @param arr collection of elements
     * @param p start of the subarray
     * @param q half key value, end of the first subarray
     * @param r end of the second subarray
     */
    private merge(arr: number[], p: number, q: number, r: number): void {
        let n1: number = q - p + 1;
        let n2: number = r - q;

        let lArr: number[] = Array(n1 + 1);
        let rArr: number[] = Array(n2 + 1);

        for (let i = 0; i < n1; i++) lArr[i] = arr[p + i];
        for (let j = 0; j < n2; j++) rArr[j] = arr[q + 1 + j];

        lArr[n1] = Infinity
        rArr[n2] = Infinity

        let i = 0;
        let j = 0;

        for (let k = p; k <= r; k++) {
            arr[k] = lArr[i] < rArr[j] 
            ? lArr[i++] 
            : rArr[j++];
        }
    }


    /**
     * @description sort a collection by a divide an conquer algorithm Merge sort
     * @param arr collection to be sorted
     * @param p start of the collection, @default 0
     * @param r end of the collection, @default arr.length
     */
    public sort(arr: number[], p: number = 0, r: number = arr.length - 1): void {
        if(p < r) {
            const q: number = Math.floor((p + r)/2);
            this.sort(arr, p, q);
            this.sort(arr, q + 1, r);
            this.merge(arr, p, q, r);
        }
    }
}