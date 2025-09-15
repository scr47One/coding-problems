function  _Merge(Arr: number[], p: number, q: number, r: number): void {
    let n1: number = q - p + 1;
    let n2: number = r - q;

    let LArr: number[] = Array(n1 + 1);
    let RArr: number[] = Array(n2 + 1);

    for (let i = 0; i < n1; i++) LArr[i] = Arr[p + i];
    for (let j = 0; j < n2; j++) RArr[j] = Arr[q + 1 + j];

    
    LArr[n1] = Infinity
    RArr[n2] = Infinity

    let i = 0;
    let j = 0;

    for (let k = p; k <= r; k++) {
        Arr[k] = LArr[i] < RArr[j] 
        ? LArr[i++] 
        : RArr[j++];
    }
}

function _MergeSort(Arr: number[], p: number, r: number): void {
    if(p < r) {
        const q: number = Math.floor((p + r)/2);
        _MergeSort(Arr, p, q);
        _MergeSort(Arr, q + 1, r);
        _Merge(Arr, p, q, r);
    }
}

let _arr: number[] = [38, 27, 43, 3, 9, 82, 10, 47, 29, 56, 4, 19];
let _p: number = 0;
let _r: number = _arr.length - 1;

_MergeSort(_arr, _p, _r);

console.log(_arr); //(12) [3, 4, 9, 10, 19, 27, 29, 38, 43, 47...]

