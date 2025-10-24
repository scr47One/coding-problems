/**
 * Given a string of round, curly, and square open and closing brackets, return whether the brackets are balanced (well-formed).
 * For example, given the string "([])[]({})", you should return true.
 * Given the string "([)]" or "((()", you should return false.
 */

function balancedBrackets(arrayP: string): boolean {
    const array  = arrayP.split('');
    if(array.length === 0) return true;
    const pairs: Record<string,string> = { "(": ")", "[": "]", "{": "}" };
    let openBrackets = [];
    if(!pairs[array[0]]) return false;
    for(let i = 0; i < array.length; i++) {
        let last = array[i]
        if(pairs[last]) openBrackets.push(last);
        else if(pairs[openBrackets[openBrackets.length - 1]] === array[i]) {
            openBrackets.pop()
        } else {
            return false;
        }
    }
    return openBrackets.length === 0
}

// Casos de prueba positivos (deben retornar true)
const positiveCases = [
    "()",
    "([])",
    "([])[]({})",
    "{[()()]}",
    "" // cadena vacía
];

for (const test of positiveCases) {
    console.log(`Test positivo "${test}":`, balancedBrackets(test)); 
    // split() para convertir la cadena en array de caracteres
}

// Casos de prueba negativos (deben retornar false)
const negativeCases = [
    "(",
    "([)]",
    "((()",
    "([{}]))",
    "]"
];

for (const test of negativeCases) {
    console.log(`Test negativo "${test}":`, balancedBrackets(test));
}


