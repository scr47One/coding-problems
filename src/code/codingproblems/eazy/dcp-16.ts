//@ts-ignore

/*
 * You run an e-commerce website and want to record the last N order ids in a log. Implement a data structure to accomplish this, with the following API:
 * record(order_id): adds the order_id to the log 
 * get_last(i): gets the ith last element from the log. i is guaranteed to be smaller than or equal to N. 
 * You should be as efficient with time and space as possible.
 * 
 * | Criterio         | Calificación            | Comentario clave                                         |
 *  ---------------- | ----------------------- | -------------------------------------------------------- |
 * | Escalabilidad    | **4/10**                | No limitado a N, acceso O(i).                            |
 * | Legibilidad      | **5/10**                | Demasiadas responsabilidades por función.                |
 * | Eficiencia       | **4/10**                | `getLast` es O(i), no O(1).                              |
 * | Correctitud      | **5/10**                | Pierde elementos en `S` y no devuelve el valor esperado. |
 * | Buenas prácticas | **5/10**                | Uso de logs, manipulación de índices, sin validaciones.  |
 * | Dificultad       | **Intermedio–Avanzado** | Requiere estructura de datos eficiente.                  |

 */

type StackType<T> = {
    top: number;

}
// we do a stack S and an auxiliar stack auxStack, create the methods push, pop and isEmpty
const push = (stack: StackType<number>, value: number): StackType<number> => {
    stack.top++;
    //@ts-ignore
    stack[stack.top] = value;
    return stack;
}

const pop = (stack: StackType<number>): {val: number, stack: StackType<number>} => {
    if(isEmpty(stack)) {
        throw new Error("overflow")
    } else {
        //@ts-ignore
        let val = stack[stack.top];
        stack.top--;
        return {val , stack};
    }
}
//!error aquí 
//! anterior const isEmpty = (stack: Stack<number>): boolean => stack.top <= 0
const isEmpty = (stack: StackType<number>): boolean => stack.top < 0

//!inicializa en -1
//@ts-ignore
let S: StackType<number> = {
    //! top: 0
    top: -1
};

let aux: StackType<number> = {
    //! top: 0
    top: -1
};


// first create a method called record and pass an order id (order_id)
function record(recordId: number) {
    // as a parameter, then add to the end of a data structure (stack)
    //@ts-ignore
    S = push(S, recordId);
    //@ts-ignore
    console.log(S.top)
}
// for searching the ith element:
// create a method name getLast with a index i as a parameter
function getLast(i: number) {
    let value = null;
    while(i>=0) {
        // if i-1 is equal to 0, return the value of the top in the stack S
        if(i===0) {
            //@ts-ignore
            console.log("the value is = " + S[S.top])
            return value
        } else {
            // else get the top of the stack S and insert the value to de aux stack
            // then pop the top of the stack S and decrement de i, 
            //@ts-ignore
            const { val, stack } = pop(S);
            //@ts-ignore
            S = stack;
            aux = push(aux, val);
            //@ts-ignore;;
            value = S[S.top]
            i--;
        }
    }
}

record(1)
record(2)
record(3)
record(4)
record(5)
record(6)
record(34)

console.log(getLast(1))



//? sugerencia de IA CIRCULAR BUFFER

class CircularLog {
  private buffer: number[];
  private capacity: number;
  private currentIndex: number;

  constructor(N: number) {
    this.buffer = new Array(N);
    this.capacity = N;
    this.currentIndex = 0;
  }

  // Agregar un nuevo pedido
  record(orderId: number): void {
    this.buffer[this.currentIndex] = orderId;
    this.currentIndex = (this.currentIndex + 1) % this.capacity;
  }

  // Obtener el i-ésimo último pedido
  getLast(i: number): number {
    if (i < 1 || i > this.capacity) {
      throw new Error(`El índice ${i} está fuera de rango`);
    }
    const index = (this.currentIndex - i + this.capacity) % this.capacity;
    return this.buffer[index];
  }
}

const log = new CircularLog(5);

log.record(10);
log.record(11);
log.record(12);
log.record(13);
log.record(14);
log.record(15); // Sobrescribe el 10

console.log(log.getLast(1)); // 15
console.log(log.getLast(2)); // 14
console.log(log.getLast(5)); // 11




