class QuickSortP3  {
    /**
     * Complexity: O(n log n)
     */
    private quickSort(elements: number[], start: number, end: number): void {
        if(start < end) {
            const mid = this.partition(elements, start, end);
            this.quickSort(elements, start, (mid - 1));
            this.quickSort(elements, (mid + 1), end);
        }
    }
    private partition(elements: number[], start: number, end: number): number {
        const pivot = elements[end]
        let i = start - 1
        for(let j = start; j <= end; j++) {
            if(elements[j] <= pivot) {
                this.exchange(elements, ++i, j);
            }
        }
        this.exchange(elements, i + 1, end)
        return i + 1
    }
    private exchange(elements: number[], first: number,  second: number): void {
        const auxFirst = elements[first];
        elements[first] = elements[second]
        elements[second] = auxFirst
    }
    public sort(elements: number[]): number [] {
        const start = 0;
        const end = elements.length - 1
        this.quickSort(elements,start, end)
        return elements
    }
    public test(): void {
        const elements = [10, 7, 8, 9, 1, 5, 3, 2, 6, 4, 11, 15, 14, 13, 12, 19, 18, 17, 16, 20, 25, 24, 23, 22, 21, 30, 29, 28, 27, 26]
        this.sort(elements)
        console.log(elements)
    }
}

new QuickSortP3().test()

