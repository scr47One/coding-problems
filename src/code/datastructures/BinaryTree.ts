import { Node } from './Node';

export class NodeTree<T> extends Node<T> {
    private _left: NodeTree<T> | null = null;
    private _right: NodeTree<T> | null = null;
    private _height: number = 0;
    
    constructor(key: T) {
        super(key)
    }
    
    public get height(): number {
        return this._height;
    }
    public set height(value: number) {
        this._height = value;
    }
    public get left(): NodeTree<T> | null {
        return this._left;
    }

    public set left(node: NodeTree<T> | null) {
        this._left = node;
    }

    public get right(): NodeTree<T> | null {
        return this._right;
    }

    public set right(node: NodeTree<T> | null) {
        this._right = node;
    }
}

export enum NodeTag {
    ROOT = "ROOT",
    LEFT = "LEFT",
    RIGHT = "RIGHT"
}


export class BinaryTree<T> {

    private _tree: NodeTree<T>;

    public get tree(): NodeTree<T> {
        return this._tree;
    }

    public set tree(value: NodeTree<T> ) {
        this._tree = value;
    }

    constructor(key: T) {
        this._tree = new NodeTree<T>(key);
    }

    /**
     * function that shows the values through the tree in order traversal
     */
    public inOrder(tree: NodeTree<T> | null = this.tree,  tag: NodeTag = NodeTag.ROOT): BinaryTree<T>{
        if(tree) {
            this.inOrder(tree.left, NodeTag.LEFT);
            console.log(tree.key, tag);
            this.inOrder(tree.right, NodeTag.RIGHT);
        }
        return this
    }

    /**
     * function that shows the values through the tree post order traversal
     */
    public postOrder(tree: NodeTree<T> | null = this.tree, tag: NodeTag = NodeTag.ROOT): BinaryTree<T> {
        if(tree) {
            this.postOrder(tree.left, NodeTag.LEFT);
            this.postOrder(tree.right, NodeTag.RIGHT);
            console.log(tree.key, tag);
        }
        return this
    }

    /**
     * function that shows the values through the tree pre order traversal
     */
    public preOrder(tree: NodeTree<T> | null = this.tree, tag: NodeTag = NodeTag.ROOT): BinaryTree<T> {
        if(tree) {
            console.log(tree.key, tag)
            this.preOrder(tree.left, NodeTag.LEFT)
            this.preOrder(tree.right, NodeTag.RIGHT)
        }
        return this
    }
    /**
     * function to console a spacer
     */
    public space(): BinaryTree<T> {
        console.log("@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@")
        return this
    }
    /**
     * Insert a key in the tree recursively
     * @info this function ignore duplicate values
     */
    private insertRecursively(key: number, tree: NodeTree<T> | null): NodeTree<T> | null {
        if (tree === null) {
            return new NodeTree<T>(key as unknown as T);
        }
        if (key < (tree.key as unknown as number)) {
            tree.left = this.insertRecursively(key, tree.left as NodeTree<T>);
        } else if (key > (tree.key as unknown as number)) {
            tree.right = this.insertRecursively(key, tree.right as NodeTree<T>);
        }
        // Ignore duplicate values
        return this.updateHeightAndBalance(tree);
    }

    /**
     * function that implements binary search algorithm
     */
    public search(key: number, tree: NodeTree<T> | null = this.tree): NodeTree<T> | null {
        if(tree === null) return null;
        if((tree.key as unknown as number) === key){
            return tree
        } else {
            if((tree.key as unknown as number) > key) {
                if(tree.left !== null) return this.search(key, tree.left)
            } else {
                if(tree.right !== null) return this.search(key, tree.right)
            }
            return null
        }
    }

    /**
     * function to set the tree's height
     */
    private getHeight(tree: NodeTree<T>|null): number{
        if(tree !== null) {
            const left: number = tree.left?.height ?? 0
            const right: number = tree.right?.height ?? 0
            tree.height = (left >= right ? left : right) + 1;
            return tree.height
        }
        return 0;
    }

    /**
     * function that returns if the tree(Node) is balanced
     */
    private getIfUnbalanced(tree: NodeTree<T>): {balanced: boolean, side: NodeTag} {
        const leftHeight = tree.left?.height ?? 0;
        const rightHeight = tree.right?.height ?? 0;
        const balanced = Math.abs(rightHeight - leftHeight) <= 1;
        const side = rightHeight > leftHeight ? NodeTag.RIGHT : NodeTag.LEFT
        return {balanced, side}
    }

    /**
     * function that balance the node tree
     */
    private balance(tree: NodeTree<T>, side: NodeTag): NodeTree<T> {
        if(side === NodeTag.RIGHT) {
            const rightRHeight = tree.right?.right?.height ?? 0;
            const leftRHeight = tree.right?.left?.height  ?? 0;
            if(rightRHeight > leftRHeight) {
                return this.simpleRotation(tree, side);
            }else {
                return this.doubleRotation(tree, side)
            }
        } else {
            const leftLHeight = tree.left?.left?.height ?? 0;
            const rightLHeight = tree.left?.right?.height ?? 0;
            if(leftLHeight > rightLHeight) {
                return this.simpleRotation(tree, side)
            } else {
                return this.doubleRotation(tree, side)
            }
        }
    }
    /**
     * function that makes a simple rotation algorithm to a unbalanced node
     */
    private simpleRotation(tree: NodeTree<T>, side: NodeTag): NodeTree<T> {
        
        let newRoot: NodeTree<T>;
        let detachedSubtree: NodeTree<T> | null = null;

        if (side === NodeTag.RIGHT) {
            newRoot = tree.right as NodeTree<T>;
            detachedSubtree = newRoot.left;
            tree.right = detachedSubtree;
            newRoot.left = tree;
        } else {
            newRoot = tree.left as NodeTree<T>;
            detachedSubtree = newRoot.right;
            tree.left = detachedSubtree;
            newRoot.right = tree;
        }

        this.getHeight(tree);
        this.getHeight(newRoot);
        return newRoot;
    }
    /**
     * function that makes a double rotation algorithm to a unbalanced node
     */
    private doubleRotation(tree: NodeTree<T>, side: NodeTag): NodeTree<T> {
        if(side === NodeTag.RIGHT) {
            tree.right = this.simpleRotation(tree.right as NodeTree<T>, NodeTag.LEFT);
            return this.simpleRotation(tree, side);
        } else if(side === NodeTag.LEFT) {
            tree.left = this.simpleRotation(tree.left as NodeTree<T>, NodeTag.RIGHT);
            return this.simpleRotation(tree, side);
        }
        return tree;
    }
    private updateHeightAndBalance(tree: NodeTree<T>) {
        this.getHeight(tree);
        const {balanced, side} = this.getIfUnbalanced(tree);
        if(!balanced) tree = this.balance(tree, side);
        return tree;
    }

    /**
     * function to insert values in the tree class attribue
     */
    public insertValues(...values: number[]): BinaryTree<T> {
        values.forEach(value => {
            this.tree = this.insertRecursively(value, this.tree) as NodeTree<T>;
        });
        return this
    }


    public delete(key: number):BinaryTree<T> {
        this.tree = this.deleteNode(this.tree as NodeTree<T>,key) as NodeTree<T>;
        return this
    }

    /**
     * subroutine to delete
     */
    private deleteNode(tree: NodeTree<T> | null , key: number): NodeTree<T> | null {
        if(tree === null) return tree;
        if(key < (tree.key as unknown as number)) {
            tree.left = this.deleteNode(tree.left as NodeTree<T>, key);
        } else if(key > (tree.key as unknown as number)) {
            tree.right = this.deleteNode(tree.right as NodeTree<T>, key)
        } else {
            if(!tree.left && !tree.right) {
                return null;
            } 
            if(!tree.left) {
                return this.updateHeightAndBalance(tree.right as NodeTree<T>) 
            } 
            
            if(!tree.right) {
                return this.updateHeightAndBalance(tree.left)
            }
            
            const successor = this.getSuccessor(tree.right as NodeTree<T>);
            tree = this.replaceNode(tree, successor);
            
        }
        return this.updateHeightAndBalance(tree);
    }

    private replaceNode(tree: NodeTree<T>, successor: NodeTree<T>): NodeTree<T> {
        tree.key = successor.key
        tree.right = this.deleteNode(tree.right as NodeTree<T>, successor.key as unknown as number);
        return tree
    }

    /**
     * function to obtain a successor to the node
     */
    private getSuccessor(tree: NodeTree<T>): NodeTree<T> {
        while(tree.left !== null) {
            tree = tree.left
        }
        return tree;
    }

    /**
     * returns the minimum node 
     */
    public getMinimum(): NodeTree<T> {
        let tree: NodeTree<T> = this.tree
        while(tree.left !== null) tree = tree.left;
        return tree
    }

    /**
     * returns the maximum node 
     */
    public getMaximum(): NodeTree<T> {
        let tree: NodeTree<T> = this.tree
        while(tree.right !== null) tree = tree.right;
        return tree
    }
}

const bt = new BinaryTree<number>(10);
bt.insertValues(5, 15, 2, 7, 12, 17, 1, 3, 6, 8, 11, 13, 16, 18);
bt.delete(5);
bt.delete(15);
bt.delete(10);
bt.inOrder();







