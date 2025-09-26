function _CountingSort(A: number[], exp: number): number[] {
    let output: number[] = Array(A.length), 
    count: number[] = Array(10).fill(0)

    for (let i = 0; i < A.length; i++) {
        const index = _GetIndex(A[i], exp)
        count[index] += 1
    }

    for (let i = 1; i <= 9; i++) {
        count[i] += count[i-1]
    }

    for (let i = A.length-1; i >= 0; i--) {
        const index = _GetIndex(A[i], exp)
        output[count[index]-1] = A[i]
        count[index] -= 1
    }

    for (let i = 0; i < A.length; i++) {
        A[i] = output[i]
    }

    return A
}

const _GetIndex = (n: number, exp: number): number => {
    return parseInt(((n/exp) % 10).toFixed(0))
}

function _GetMax(A: number[]): number {
    let max = A[0];
    for (let index = 0; index < A.length; index++) {
        max = max < A[index] ? A[index] : max
    }
    return max
}

function _RadixSort(A: number[]): number[] {
    let max = _GetMax(A), exp = 1

    while(parseInt((max/exp).toFixed(0)) > 1) {
        console.log(exp)
        A = _CountingSort(A, exp)
        exp *= 10
    } 

    return A
}


let _radixArr = [329, 457, 657, 839, 436, 720, 355]
_radixArr = _RadixSort(_radixArr)
console.log(_radixArr)