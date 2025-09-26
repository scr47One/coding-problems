/*
	? Easy
	* Given a list of numbers and a number k, return whether any two numbers from the list add up to k.
	* For example, given [10, 15, 3, 7] and k of 17, return true since 10 + 7 is 17.
	* | Criterio             | Puntuación | Comentario                                        |
| -------------------- | ---------- | ------------------------------------------------- |
| **Escalabilidad**    | 6/10       | O(n²), podría mejorar usando un Set.              |
| **Legibilidad**      | 7/10       | El nombre de la función induce a confusión.       |
| **Eficiencia**       | 6/10       | Se puede optimizar a O(n).                        |
| **Correctitud**      | 7/10       | No devuelve exactamente lo que pide el enunciado. |
| **Buenas prácticas** | 6/10       | Nombres y estructura mejorables.                  |
| **Dificultad**       | 3/10       | Problema sencillo, solución básica.               |

*/

const numberList = [10, 15, 3, 7];

const kList = [17, 25];

console.log(getIsAddUpToK(17, numberList));

function getIsAddUpToK(k: number, args: number[]) {
	return args.map((val2: number, index1) =>
		args.some(
			(val3: number, index2) => index1 !== index2 && val2 + val3 === k
		)
	);
}
