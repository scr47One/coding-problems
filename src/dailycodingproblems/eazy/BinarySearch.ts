let A = [1, 3, 5, 7, 9, 12],
target = 6

function BinarySearch(A: number[], start: number, end: number, target: number){
    if(start < end) {
        let q = Math.trunc((start + end - 1) / 2)
        if (A[q] >= target) {
            return q 
        } else {
            return BinarySearch(A, q + 1, end, target);
        } 
    }
    return -1
}

console.log(BinarySearch(A, 0, A.length - 1, target))

/**
 * correcciones: 1 ; 1
 * auto: 3
 */


function _BinarySearch(
    A: number[],
    start: number,
    end: number,
    target: number,
    result: number = -1
): number {
    // Caso base: rango inválido → devolvemos el mejor resultado encontrado
    if (start > end) return result;

    let q = Math.trunc((start + end) / 2);

    if (A[q] >= target) {
        // Guardamos el índice como candidato y seguimos buscando a la izquierda
        return _BinarySearch(A, start, q - 1, target, q);
    } else {
        // Si A[q] es menor, buscamos en la mitad derecha
        return _BinarySearch(A, q + 1, end, target, result);
    }
}

// Ejemplo de prueba
A = [1, 3, 3, 3, 7, 9];
target = 3;
console.log(_BinarySearch(A, 0, A.length - 1, target));  // Salida esperada: 1
