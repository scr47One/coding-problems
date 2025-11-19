/*
* Repaso
*/

/**
 * @class BinarySearch
 */
export class BinarySearch {
    /**
     * @description Search by binary search algorithm recursively
     * @complexity O(log n)
     * @param array {number []} coleccion de elementos
     * @param first first element of the subarray
     * @param last last element of the subarray
     * @param target element target to find
     * @returns {T | null } the element or null if doesn't exists
     */
    public searchRecursively<T>(array: T[], first: number, last: number, target: T): T | null {
        if (first > last) return null;
        let mid = Math.trunc((first + last) / 2);
        if (array[mid] === target) return array[mid];
        if (array[mid] > target) {
            return this.searchRecursively(array, first, mid - 1, target);
        } else {
            return this.searchRecursively(array, mid + 1, last, target);
        }
    }
    //todo: function using iterative way
}