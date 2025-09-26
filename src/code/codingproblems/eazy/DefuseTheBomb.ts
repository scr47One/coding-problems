/**
 * You have a bomb to defuse, and your time is running out! Your informer will provide you with a circular array code of length of n and a key k.

To decrypt the code, you must replace every number. All the numbers are replaced simultaneously.

If k > 0, replace the ith number with the sum of the next k numbers.
If k < 0, replace the ith number with the sum of the previous k numbers.
If k == 0, replace the ith number with 0.
As code is circular, the next element of code[n-1] is code[0], and the previous element of code[0] is code[n-1].

Given the circular array code and an integer key k, return the decrypted code to defuse the bomb!
 */
//declare a function whose return an array and thats receive an array arr, and a k number as parameters
//the sliding window (subarray) will be the sum of the numbers, 
// updated when the arr[start] and arr[end] increments by 1,
// that means, decrement arr[start] to the current sum and add the arr[end] to the current sum
// and set this value to the decriptArr in the ith position
// by define an aux value to know how many values will go through in the loop
// or decrement the absolute value of k while k >= 0
// and reset the end value to 0 when end > arr.length-1
function decrypt(arr: number[], k: number): number[] {
    const decriptArr:number[] = []
    let start = k >= 0 ? 1: arr.length - 1, end = k >= 0 ? 1: arr.length-1, aux = 0, sum = 0;
    for(let i = 0; i < arr.length; i++) {

        while(aux < Math.abs(k)) {
            sum += arr[end]
            if(k >= 0) {
                end = end >= arr.length-1 ? 0 : end + 1
            } else {
                start = start < 0 ? arr.length-1 : start - 1
            }
            aux++
        }
        aux--
        decriptArr[i] = sum
        if(k >= 0) {
            sum -= arr[start]
            start = start >= arr.length - 1 ? 0 : start + 1
        } else {
            sum -= arr[end]
            end = end <= 0 ? arr.length - 1 : end - 1
        }
    }

    return decriptArr
}

let code = [2,4,9,3], n = -2
console.log(decrypt(code, n))