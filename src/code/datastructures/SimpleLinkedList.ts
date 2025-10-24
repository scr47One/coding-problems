import { Node } from './Node';

export class SimplyLinkedNode<T> extends Node<T> {
    private _next: SimplyLinkedNode<T> | null = null;
    constructor(key: T) {
        super(key)
    }
    public get next(): SimplyLinkedNode<T> | null {
        return this._next;
    }
    public set next(value: SimplyLinkedNode<T> | null) {
        this._next = value;
    }
}

export class SimplyLinkedList<T> {
    private _head: SimplyLinkedNode<T> | null = null;
    public get head(): SimplyLinkedNode<T> | null {
        return this._head;
    }
    public set head(value: SimplyLinkedNode<T> | null) {
        this._head = value;
    }
    public search(x: T, node: SimplyLinkedNode<T> | null): SimplyLinkedNode<T> {
        if(node === null) throw new Error("Cannot find the node")
        if(x === node.key) {
            return node
        } else {
            return this.search(x, node.next);
        }
    }

    public insert(value: T, index: number, node: SimplyLinkedNode<T>): SimplyLinkedNode<T> {
        let aux: SimplyLinkedNode<T> = node;
        let count: number = 0;
        while(count < index) {
            if(aux.next === null) throw new Error("Cannot find the node") 
            aux = aux.next
            count++
        }
        const newNode: SimplyLinkedNode<T> = new SimplyLinkedNode<T>(value);
        newNode.next = aux.next;
        aux.next = newNode;
        return aux;
    }

    public deleteByIndex(index: number, node: SimplyLinkedNode<T>): SimplyLinkedNode<T> | null{
        let aux: SimplyLinkedNode<T> = node;
        let prev: SimplyLinkedNode<T> | null = null;
        let count: number = 0;
        while(count < index) {
            prev = aux;
            if(aux.next === null) throw new Error("Cannot find the node"); 
            aux = aux.next
            count++
        }
        if(count === 0) {
            if(aux.next === null) throw new Error("Cannot find the node")
            aux = aux.next;
            return aux;
        }else {
            if(prev === null) throw new Error("Cannot find the node")
            prev.next = aux.next
            return prev
        }
    }
}