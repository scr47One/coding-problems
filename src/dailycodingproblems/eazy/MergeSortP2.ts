class MergeSortAlgorithm {

    private _Merge(Arr: number[], start: number, mid: number, end: number ): void {
        const LEnd = mid - start + 1, REnd = end - mid;
        const Left = Array(LEnd + 1).fill(0), Right = Array(REnd + 1).fill(0)
        
        for(let i = 0; i < LEnd; i++) {
            Left[i] = Arr[start + i]
        }

        for(let i = 0; i < REnd; i++) {
            Right[i] = Arr[mid + 1 + i]
        }
 
        Left[LEnd] = Infinity
        Right[REnd] = Infinity

        let i = 0, j = 0
        for (let k = 0; k < Arr.length; k++) {
          
            if (Left[i] < Right[j]) {
                Arr[k] = Left[i]
                i++
            } else {
                Arr[k] = Right[j]
                j++
            }
        }
    }

    public _MergeSort(Arr: number[], start: number, end: number): void {
        if(start < end) {
            const mid = Math.floor((start + end) / 2)
            this._MergeSort(Arr, start, mid)
            this._MergeSort(Arr, mid + 1, end)
            this._Merge(Arr, start, mid, end)
        }
    }
}

const msa = new MergeSortAlgorithm()

let Arr = [5,2,4,6,1,3]

console.log(Arr)
msa._MergeSort(Arr, 0, Arr.length)
console.log(Arr)
