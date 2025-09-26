type Estudiante = {nombre:string, edad:number, promedio: number}

const estudiantes: Estudiante[] = [
    {nombre: "Ana", edad: 20, promedio: 8.5},
    {nombre: "Luis", edad: 19, promedio: 9.0},
    {nombre: "Juan", edad: 22, promedio: 8.5},
    {nombre: "Carla", edad: 21, promedio: 9.0},
    {nombre: "Pedro", edad: 20, promedio: 8.5}
]


function StudentsInsertionSort(estudiantes: Estudiante[] ): void {
    InsertionSortPromedios(estudiantes)
    logs(estudiantes)
}

function logs(estudiantes: Estudiante[]) {
    for (const estudiante of estudiantes) {
        console.log(estudiante.promedio + " " + estudiante.edad + "  " + estudiante.nombre)
    }
} 

function InsertionSortPromedios(estudiantes: Estudiante[] ): void {
    for (let j = 1; j < estudiantes.length; j++) {
        let key: {nombre: string, edad: number, promedio: number} = estudiantes[j]
        let i = j - 1
        while(i >= 0 && CompareStudents(estudiantes[i], key)) {
            estudiantes[i + 1] = estudiantes[i]
            i--
        }
        estudiantes[i + 1] = key
    }
}

function CompareStudents(estudiante: Estudiante, key: Estudiante): boolean {
    let first = estudiante.promedio < key.promedio,
        second = estudiante.promedio === key.promedio && estudiante.edad > key.edad,
        third = estudiante.edad === estudiante.edad && estudiante.nombre > estudiante.nombre

    return first || second || third
}

StudentsInsertionSort(estudiantes)

let runn = StudentsInsertionSort(estudiantes)

export {
    
}