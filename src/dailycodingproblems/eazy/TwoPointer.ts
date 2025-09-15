//Revisión fallida,

const arr1 = [1, 3, 4, 6, 8, 9, 11, 14]
const tar = 17

function getPair(array: number[], target: number): {l: number, r: number} | false {
    let left = 0, right = array.length - 1, sum: number
    while(left < right) {
        sum = array[left] + array[right]
        if(sum === target) {
            return { l: array[left], r: array[right]}
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }
    return false;
}

console.log(getPair(arr1,tar))
