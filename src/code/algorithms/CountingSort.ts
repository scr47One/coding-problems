export class CountingSort {
    /**
     * @description Sort arrays by the counting sort algorithm
     * @param array 
     */
    public sort(array: number[]): void {
        let min: number = Math.min(...array),
        max: number = Math.max(...array);
        if( min < max) {
            const k = max - min + 1
            const count: number[] = Array(k).fill(0);

            for (let i = 0; i < array.length; i++) count[array[i] - min]++;
            for (let i = 1; i < count.length; i++) count[i] += count[i - 1];

            const output: number[] = Array(array.length);

            for (let i = array.length - 1; i >= 0; i--) output[--count[array[i] - min]] = array[i];
            
            for (let i = 0; i < array.length; i++) array[i] = output[i];
        }
    }
}