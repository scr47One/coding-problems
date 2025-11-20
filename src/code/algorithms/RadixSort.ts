/**
 * @class RadixSort
 * @review
 */
export class RadixSort {
    /**
     * @description Stable counting sort subroutine, counts each digit in the current digit
     * @param array {number []} the array that will be counted by amount in the current digit
     * @param digit {number} the current digit
     */
    private countingSort(array: number[], digit: number): void {
        const count: number[] = Array(10).fill(0);
        const output: number[] = Array(array.length).fill(0);
        //reusable index calc
        const index = (element: number): number => (Math.trunc((element/digit)%10));
        //count by digit at the index
        for (let i = 0; i < array.length; i++) count[index(array[i])]++;
        //place the last index element of each digit
        for (let i = 1; i < count.length; i++) count[i] += count[i-1];
        //in descending order fill the output array, decrement the count and use as index to place the element in its correct current digit order
        for (let i = array.length - 1; i >= 0; i--) output[--count[index(array[i])]] = array[i];
        //copy the output array to the original array
        for (let i = 0; i < array.length; i++) array[i] = output[i];
    }

    /**
     * @description get the max value in a collection
     */
    private getMax(array: number[]): number {
        let max = 0
        if(array.length > 0) {
            max = array[0];
            for (let i = 0; i < array.length; i++) max = array[i] > max ? array[i] : max;
        } 
        return max
    }
    
    /**
     * @description sort by the Radix sort algorithm
     * @param array {number[]} array of number that will be sorted
     */
    public sort(array: number[]): void {
        //get the max value to find the break while condition
        const max = this.getMax(array);
        //define the digit and calculate the first value of curr
        let digit = 1,  curr = Math.trunc(max/digit)
        while(curr > 0) {
            //call the subroutine 
            this.countingSort(array, digit);
            //multiply by 10 to get the next digit
            digit*=10;
            //calculate and breaks if is not bigger than 0
            curr = Math.trunc(max/digit)
        }
    }
}