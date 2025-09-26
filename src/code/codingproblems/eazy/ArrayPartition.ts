/*
*    Given an integer array nums of 2n integers, group these integers into n pairs (a1, b1), (a2, b2), ..., (an, bn) 
*    such that the sum of min(ai, bi) for all i is maximized. 
*    Return the maximized sum.
*/
function arrayPairSum(A: number[]): number {
    let max = A.length > 1 ? A[0] : 0
    let min = max
    const count: {key: number, value: number}[] = []

    for(let i = 0; i < A.length; i++) {
        max = A[i] > max ? A[i] : max
        min = A[i] < min ? A[i] : min
        if(count[A[i]]) {
            count[A[i]].value += 1
        } else {
            count[A[i]] = {
                key: A[i],
                value: 1
            }
        }
    }
    
    let i = 0
    let isFirst = true
    let sum = 0
    for(let j = min; j < max + 1; j++) {
        while(count[j] && count[j].value > 0) {
            count[j].value -= 1
            sum += isFirst ? A[i] : 0
            isFirst = !isFirst
            i++
        }
    }
    return sum
};

let  nums1 = [6,2,6,5,1,2]

console.log(arrayPairSum(nums1)) //9

/** //?Revisión
 * function arrayPairSum(A: number[]): number {
    // Paso 1: Encontrar valores mínimo y máximo
    let max = A[0];
    let min = A[0];
    for (let i = 1; i < A.length; i++) {
        if (A[i] > max) max = A[i];
        if (A[i] < min) min = A[i];
    }

    // Paso 2: Inicializar el count array con ceros
    const range = max - min + 1;
    const count: number[] = new Array(range).fill(0);

    // Paso 3: Llenar el count array
    for (let i = 0; i < A.length; i++) {
        count[A[i] - min]++; // desplazamos índices usando "min"
    }

    // Paso 4: Recorrer count y sumar los números correctos
    let sum = 0;
    let pickMin = true; // Alterna entre "tomar" y "saltar" números

    for (let j = 0; j < count.length; j++) {
        while (count[j] > 0) {
            if (pickMin) {
                sum += j + min; // Recuperamos el número real
            }
            pickMin = !pickMin;
            count[j]--;
        }
    }

    return sum;
}

// Ejemplo de prueba
let nums = [6, 2, 6, 5, 1, 2];
console.log(arrayPairSum(nums)); // 9

 */