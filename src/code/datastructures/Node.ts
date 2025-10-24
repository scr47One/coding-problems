export class Node<T> {
    private _key: T;

    constructor(key: T) {
        this._key = key;
    }

    public get key(): T {
        return this._key;
    }
    public set key(value: T) {
        this._key = value;
    }
}