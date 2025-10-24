/**
 * Represents a generic FIFO (First-In-First-Out) Queue data structure.
 * 
 * The `Queue<T>` class allows inserting elements at the rear and removing them from the front,
 * maintaining the FIFO principle. All main operations (`enqueue`, `dequeue`, `peek`, `size`, `isEmpty`)
 * are constant time O(1), ensuring efficient performance for real-time and data-processing scenarios.
 *
 * This implementation uses a dynamic array as internal storage and index pointers (`front`, `rear`)
 * to track elements, avoiding array shifting and optimizing memory reuse.
 *
 * @template T The type of elements stored in the queue.
 * 
 * @example
 * // Basic usage
 * const queue = new Queue<number>();
 * queue.enqueue(10);
 * queue.enqueue(20);
 * console.log(queue.peek());  // 10
 * console.log(queue.andDequeue()); // 10
 * console.log(queue.size());  // 1
 * 
 * @example
 * // Using the builder pattern
 * const users = new Queue<string>()
 *     .andEnqueue("Alice")
 *     .andEnqueue("Bob")
 *     .andEnqueue("Charlie");
 * 
 * console.log(users.size());  // 3
 * console.log(users.andDequeue()); // "Alice"
 * 
 * @example
 * // Clearing the queue
 * users.clear();
 * console.log(users.isEmpty()); // true
 */
class Queue<T> {
    /**
     * Index of the front element in the queue.
     * @private
     * @type {number}
     */
    private _front: number = 0;

    /**
     * Index where the next element will be inserted (rear of the queue).
     * @private
     * @type {number}
     */
    private _rear: number = 0;

    /**
     * Internal array used to store elements.
     * @private
     * @type {T[]}
     */
    private _elements: T[] = [];

    /**
     * Gets the index of the current front.
     * @readonly
     * @type {number}
     */
    public get front(): number {
        return this._front;
    }

    public set front(value: number) {
        this._front = value;
    }

    /**
     * Gets the index of the rear pointer.
     * @readonly
     * @type {number}
     */
    public get rear(): number {
        return this._rear;
    }

    public set rear(value: number) {
        this._rear = value;
    }

    /**
     * Gets the internal array of elements (for debugging or inspection).
     * Modifying this directly is not recommended.
     * @type {T[]}
     */
    public get elements(): T[] {
        return this._elements;
    }

    public set elements(value: T[]) {
        this._elements = value;
    }

    /**
     * Returns the front element of the queue without removing it.
     * @returns {T} The element at the front of the queue.
     * @throws {Error} If the queue is empty.
     */
    public peek(): T {
        if (this.isEmpty()) throw new Error("Queue is empty");
        return this.elements[this.front];
    }

    /**
     * Checks whether the queue is empty.
     * @returns {boolean} `true` if the queue has no elements, otherwise `false`.
     */
    public isEmpty(): boolean {
        return this.size() === 0;
    }

    /**
     * Returns the number of elements currently in the queue.
     * @returns {number} The size of the queue.
     */
    public size(): number {
        return this.rear - this.front;
    }

    /**
     * Inserts an element at the rear of the queue and returns the queue instance.
     * This allows chaining multiple operations (builder pattern).
     *
     * @param {T} element The element to be added.
     * @returns {Queue<T>} The current queue instance.
     * 
     * @example
     * const q = new Queue<number>().andEnqueue(1).andEnqueue(2);
     */
    public andEnqueue(element: T): Queue<T> {
        this.elements[this.rear++] = element;
        return this;
    }

    /**
     * Inserts an element at the rear of the queue.
     * @param {T} element The element to insert.
     * @returns {void}
     */
    public enqueue(element: T): void {
        this.elements[this.rear++] = element;
    }

    /**
     * Removes and returns the front element of the queue.
     * Throws an error if the queue is empty.
     *
     * @returns {T} The removed front element.
     * @throws {Error} If the queue is empty (underflow).
     */
    public andDequeue(): T {
        if (this.isEmpty()) throw new Error("Queue underflow");
        const deleted: T = this.elements[this.front];
        delete this.elements[this.front];
        this.front++;
        if (this.isEmpty()) this.clear();
        return deleted;
    }

    /**
     * Removes all elements from the queue and resets its state.
     * @returns {void}
     */
    public clear(): void {
        this._front = 0;
        this._rear = 0;
        this._elements = [];
    }
}
