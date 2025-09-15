
//O(nlogn)
function __QuickSort(Arr: number[], start: number, end: number) {
    if(start < end) {
        let q = __Partition(Arr, start, end)
        __QuickSort(Arr, q + 1, end)
        __QuickSort(Arr, start, q - 1)
    }
}

function __Partition(Arr: number[], start: number, end: number): number {
    let pivot = Arr[end], i = start - 1
    for(let j = start; j < end - 1; j ++ ) {
        if(Arr[j] <= pivot) {
            i++;
            __Exchange(Arr, i, j)
        }
    }
    __Exchange(Arr, i + 1, end)
    return i + 1
}

function __Exchange(Arr: number[], curr: number, prev: number) {
    let aux = Arr[curr]
    Arr[curr] = Arr[prev]
    Arr[prev] = aux
}