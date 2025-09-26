/*
 ? HARD
 * Given an array of integers,
 * return a new array such that each element at index i of the new array is the product of all the numbers in the original array except the one at i.
 * For example, if our input was [1, 2, 3, 4, 5],
 * the expected output would be [120, 60, 40, 30, 24].
 * If our input was [3, 2, 1], the expected output would be [2, 3, 6].
 * Follow-up: what if you can't use division?
 */

function getProductArray(arrayIntegers: number[]) {
	return arrayIntegers.map((_, index) =>
		arrayIntegers.reduce((prev, current, currIndex) =>
			currIndex !== index ? prev * current : prev + 0
		)
	);
}

console.log(getProductArray([1, 2, 3, 4, 5]));

/**
 * Escalabilidad: 6/10

Legibilidad: 7/10

Eficiencia: 5/10

Correctitud general: 9/10

Buenas prácticas: 6/10

Dificultad: Intermedio
*/