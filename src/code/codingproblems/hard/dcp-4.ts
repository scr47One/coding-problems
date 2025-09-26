/*
 ? HARD
 * Given an array of integers, find the first missing positive integer in linear time and constant space.
 * In other words, find the lowest positive integer that does not exist in the array.
 * The array can contain duplicates and negative numbers as well.
 * For example,
 * the input [3, 4, -1, 1] should give 2.
 * The input [1, 2, 0] should give 3.
 * You can modify the input array in-place.
 */

let a1 = [3, 4, -1, 1];

// first sort the array
a1 = a.sort((a, b) => a - b);

getMissedNumber(a1);

function getMissedNumber(list: number[]) {
	const b: number[] = [];

	for (let i = 0; i < list.length; i++) {
		//get the previous value and posterior value of each element in the array
		const sPrev = list[i] - 1;
		const sPos = list[i] + 1;
		//verify if the values exists in the list
		let prev = list.find((val) => val === sPrev);
		let pos = list.find((val) => val === sPos);

		//if one or both values doesn't exists and those are positive,
		//push that values to an array
		if (!prev && sPrev >= 0) {
			b.push(sPrev);
		}

		if (!pos && sPos >= 0) {
			b.push(sPos);
		}
	}

	//of the array of values that doesn't exists get the minor of them
	return Math.min(...b);
}

/*
 *Escalabilidad: 5/10

Legibilidad: 7/10

Eficiencia: 4/10

Correctitud general: 6/10

Buenas prácticas: 5/10 
 */
