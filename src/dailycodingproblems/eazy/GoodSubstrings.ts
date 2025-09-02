/**
 * A string is good if there are no repeated characters.
 * Given a string s​​​​​, return the number of good substrings of length three in s​​​​​​.
 * Note that if there are multiple occurrences of the same substring, every occurrence should be counted.
 * A substring is a contiguous sequence of characters in a string.
 */


function goodSubstrings(array: string): string[][] {
    //we define the subString array, the limit value k and the result array
    let subString: string[] = [], k = 3, resultArr: string[][] = []

    //loop into the array with use end as index
    for(let end = 0; end < array.length; end++) {
        // push to the end of the reslutArr the value of array[end]
        subString.push(array[end]);
        // compare if end is bigger or equals to k - 1
        if(end >= k-1) {
            //compare by the way start != end && mid != end && mid != start
            if (subString[0] !== subString[subString.length-1] && subString[0] !== subString[1] && subString[subString.length-1] !== subString[1]) {
                //if true push the current subString into the resultArr and then shift the first value of the subArray
                resultArr.push([...subString])
            }
            subString.shift()
        }
    }

    return  resultArr
}

const s = "xyzzaz"
console.log(goodSubstrings(s))
//result
/*
(1) [Array(3)]
    0:(3) ["x", "y", "z"]
    [[Prototype]]:[]
*/

function goodSubstrings1(s: string): string[][] {
    const result: string[][] = [];

    for (let i = 0; i < s.length - 2; i++) {
        const sub = [s[i], s[i + 1], s[i + 2]];
        if (new Set(sub).size === 3) {
            result.push(sub);
        }
    }

    return result;
}

console.log(goodSubstrings1("xyzzaz"));
// [["x","y","z"]]




