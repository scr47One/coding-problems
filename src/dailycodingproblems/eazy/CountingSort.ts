function __CountingSort_PairSum(A: number[]): number {
    let O: number[] = new Array(A.length), max = A[0], min = A[0], sum = 0;

    for(let i = 0; i < A.length; i++) {
        if(max < A[i]) {
            max = A[i]
        } else if( min > A[i]) {
            min = A[i]
        }
    }
    let k = max - min + 1
    let C: number[] = new Array(k).fill(0)
    for(let i = 0; i < A.length; i++) {
        const index = A[i] - min;
        C[index]++;
    }
    //?
    for(let j = 1; j <= C.length - 1; j++) C[j] += C[j - 1];
    //?
    for(let i = A.length-1; i >= 0; i--) {
        O[C[A[i] - min] - 1] = A[i]
        C[A[i] - min]--
    }
    
    for (let i = 0; i < A.length; i++) { 
        sum += PairIndexSum(A[i], i)
        A[i] = O[i]
    };
    return sum
}

function PairIndexSum(V: number, I: number): number {
    return I%2 == 0 ? V : 0;
}

let nums = [4, 2, 1, 3, 2]

console.log(__CountingSort_PairSum(nums))
console.log(nums)

/*
*Correccion: 2
*Auto: 2
*/


