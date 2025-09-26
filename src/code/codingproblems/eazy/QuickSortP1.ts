export default {
    methods: {
        Partition(A: number[], p: number, r: number): number {
            let x = A[r];
            let i = p - 1;

            for(let j = p; j < r; j++) {
                if(A[j] <= x ) {
                    i++
                    this.Exchange(A, i, j)
                }
            }

            this.Exchange(A, i + 1, r)
            return i + 1
        },
        Exchange(A: number[], a1: number, a2: number) {
            const aux = A[a1]
            A[a1] = A[a2]
            A[a2] = aux
        },
        QuickSort(A: number[], p: number, r: number) {
            if (p < r) {
                let q = this.Partition(A, p, r)
                this.QuickSort(A, p, q - 1)
                this.QuickSort(A, q + 1, r)
            }
        },
        Run() {
            let arr3 = [10, 7, 8, 9, 1, 5]
            this.QuickSort(arr3, 0, arr3.length - 1)
            console.log(arr3)
        }
    },
}


