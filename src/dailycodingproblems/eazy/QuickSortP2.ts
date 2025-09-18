
export default {
    namespace: "QuickSortP1",
    methods: {
        //O(nlogn)
        __QuickSort(Arr: number[], start: number, end: number) {
            if(start < end) {
                let q = this.__Partition(Arr, start, end)
                this.__QuickSort(Arr, q + 1, end)
                this.__QuickSort(Arr, start, q - 1)
            }
        },
        __Partition(Arr: number[], start: number, end: number): number {
            let pivot = Arr[end], i = start - 1
            for(let j = start; j < end - 1; j ++ ) {
                if(Arr[j] <= pivot) {
                    i++;
                    this.__Exchange(Arr, i, j)
                }
            }
            this.__Exchange(Arr, i + 1, end)
            return i + 1
        },
        __Exchange(Arr: number[], curr: number, prev: number) {
            let aux = Arr[curr]
            Arr[curr] = Arr[prev]
            Arr[prev] = aux
        },
        __Run() {
            let arr3 = [10, 7, 8, 9, 1, 5, 3, 2, 6, 4, 11, 15, 14, 13, 12, 19, 18, 17, 16, 20, 25, 24, 23, 22, 21, 30, 29, 28, 27, 26]
            this.__QuickSort(arr3, 0, arr3.length - 1)
            console.log(arr3)
        }
    },
}