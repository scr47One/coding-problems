function CountingSort(A: number[], exp: number): number[] {
    let count: number[] = Array(10).fill(0), output: number[] = Array(A.length)
    
    for(let i = 0; i < A.length; i++) {
        const index:number = parseInt(((A[i] / exp) % 10).toFixed(0))
        count[index] += 1
    }

    for(let i = 1; i <= 9; i++ ) {
        count[i] += count[i - 1]
    }

    for(let i = A.length - 1; i >= 0; i-- ) {
        const index:number = parseInt(((A[i] / exp) % 10).toFixed(0))
        output[count[index] - 1] = A[i]
        count[index] -= 1
    }

    for(let i = 0; i < A.length; i++) {
        A[i] = output[i]
    }
    return A
}

function GetMax(A: number[]): number {
    let max = A[0]
    for(let i = 0; i < A.length; i++) {
        if(max < A[i]) {
            max = A[i]
        }
    }
    return max
}

function RadixSort(A: number[]): number[] {
    let max = GetMax(A), exp = 1, curr = parseInt((max/exp).toFixed(0))
    
    do {
        A = CountingSort(A, exp)
        exp *= 10
        curr = parseInt((max/exp).toFixed(0))
    } while(curr > 1)
    return A
}

let radixArr = [329, 457, 657, 839, 436, 720, 355]

console.log(RadixSort(radixArr))