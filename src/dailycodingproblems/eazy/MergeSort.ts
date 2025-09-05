/**
 * Given an array of integers nums, sort the array in ascending order and return it.
 * You must solve the problem without using any built-in functions in O(nlog(n)) time complexity 
 * and with the smallest space complexity possible.
 */


function Merge(A: number[], p: number, q: number, r: number) {
    //!
    let n1 = q - p + 1
    let n2 = r - q
    let L: number[] = Array(n1 + 1), R: number[] = Array(n2 + 1)

    //!
    for(let i = 0; i < n1 + 1; i++  ) L[i] = A[p + i];
    for(let j = 0; j < n2 + 1; j++) R[j] = A[q + 1 + j];

    L[n1] = Infinity
    R[n2] = Infinity

    let i = 0, j = 0

    for(let k = p; k <= r; k++) {
        if(L[i] <= R[j] ) {
            A[k] = L[i]
            i++
        } else {
            A[k] = R[j]
            j++
        }
    }
}

const calcQ = (p: number, r: number ) => Math.trunc((p + r) / 2)

function MergeSort(A: number[], p: number, r: number): number[] {
    if(p < r) {
        let q = calcQ(p, r)
        MergeSort(A, p, q)
        MergeSort(A, q + 1, r)
        Merge(A, p, q, r)
    }
    return A
}


let a = [0, 5,1,2,0, -1, -2, 6, 8, 10, 9], p = 0, r = a.length-1;

console.log(MergeSort(a, p, r)) //(11) [-2, -1, 0, 0, 1, 2, 5, 6, 8, 9, 10]