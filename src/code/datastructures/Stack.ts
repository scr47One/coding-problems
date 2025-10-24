
class Stack<T> {
    private _top: number = 0;
    public get top(): number {
        return this._top;
    }
    public set top(value: number) {
        this._top = value;
    }
    private _elements: T[] = [];
    public get elements(): T[] {
        return this._elements;
    }
    public set elements(value: T[]) {
        this._elements = value;
    }

    public peek(): T | null {
        if(!this.isEmpty()) return this.elements[this.top]
        return null
    }

    public isEmpty(): boolean {
        return this.top === 0;
    }

    public push(element: T): Stack<T> {
        this.top = !this.isEmpty() ? ++this.top : 1;
        this.elements[this.top] = element;
        return this
    }

    public pop(): T {
        if(this.isEmpty()) throw new Error("Stack underflow")
        const deleted = this.elements[this.top];
        delete this.elements[this.top--];
        if(this.top === 0 ) this.clear()
        return deleted
    }
    
    public clear(): Stack<T> {
        this.elements = []
        return this
    }

    public size(): number {
        return this.top;
    }
}

const stack = new Stack<Number>();
console.log(stack.push(5).push(2).push(3).push(4).push(1))
console.log(stack.pop())
console.log(stack.pop())
console.log(stack.pop())
console.log(stack.pop())
console.log(stack.pop())
console.log(stack)




