

let array = [2, 1, 5, 1, 3, 2], k = 3

function maxSumWindow(a:number[], k: number): number {
    let start = 0, end = 0, wSum = 0, maxSum = 0;

    for(end; end < a.length; end++) {
        wSum += a[end]
        if(end >= k-1) {
            maxSum = wSum > maxSum ? wSum : maxSum
            wSum -= a[start]
            start++
        }
    }
    return maxSum
}

console.assert(maxSumWindow(array, k) == 9, "" )

function minSubarraySum(A: number[], S: number): number {
    let wStart = 0, wSum = 0, minLength = Infinity

    for(let wEnd = 0; wEnd < A.length; wEnd++) {
        wSum += A[wEnd]
        while(wSum >= S) {
            const currLength = wEnd - wStart + 1
            if(currLength < minLength) {
                minLength = currLength
            }
            wSum -= A[wStart]
            wStart++
        }
    }

    if(minLength == Infinity) {
        return 0
    }

    return minLength
}
//@ts-ignore
let arr = [2, 1, 5, 2, 8], S = 7

console.log(minSubarraySum(arr,S))

/**
 * 
 */
function slidingWindowG(array: number[], condition: Function) {
    let start = 0, end = 0, current = 0;
    for (end = 0; end < array.length; end++) {
        current = end - start
        while(!condition(array, start, end, current)) {
            start++;
        }
        if(condition(array, start, end, current)) {
            return current
        }
    }
}