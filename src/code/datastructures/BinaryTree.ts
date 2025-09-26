export class Node {
    private _left: Node | null = null;
    private _right: Node | null = null;
    private _height: number = 0;
    private _key: number;
    
    constructor(key: any) {
        this._key = key
    }
    
    public get height(): number {
        return this._height;
    }
    public set height(value: number) {
        this._height = value;
    }
    public get left(): Node | null {
        return this._left;
    }

    public set left(node: Node | null) {
        this._left = node;
    }

    public get right(): Node | null {
        return this._right;
    }

    public set right(node: Node | null) {
        this._right = node;
    }

    public get key(): number {
        return this._key;
    }

    public set key(value: number) {
        this._key = value;
    }
}

export class BinaryTree {
    
    /**
     * Insert a key in the tree recursively
     * @info this function ignore duplicate values
     */
    public insertRecursively(key: number, tree: Node): void {
        if(tree.key === undefined || tree.key === null) {
            tree.key = key;
        } else if(tree.key > key) {
            if(tree.left) {
                this.insertRecursively(key, tree.left);
            } else {
                tree.left = new Node(key);
            }
        } else if(tree.key < key) {
            if(tree.right) {
                this.insertRecursively(key, tree.right);
            } else {
                tree.right = new Node(key);
            }
        }
    }
    
    /**
     * function that shows the values through the tree in order traversal
     */
    public inOrder(tree: Node | null): void {
        if(tree) {
            this.inOrder(tree.left);
            console.log(tree.key);
            this.inOrder(tree.right);
        }
    }

    /**
     * function that shows the values through the tree post order traversal
     */
    public postOrder(tree: Node | null): void {
        if(tree) {
            this.postOrder(tree.left);
            this.postOrder(tree.right);
            console.log(tree.key);
        }
    }

    /**
     * function that shows the values through the tree pre order traversal
     */
    public preOrder(tree: Node | null): void {
        if(tree) {
            console.log(tree.key)
            this.preOrder(tree.left)
            this.preOrder(tree.right)
        }
    }

    public search(key: number, tree: Node): Node | null {
        if(tree.key === key){
            return tree
        } else {
            if(tree.key > key) {
                if(tree.left !== null) return this.search(key, tree.left)
            } else {
                if(tree.right !== null) return this.search(key,tree.right)
            }
        }
        return null
    }
    /**
     * @todo almacenar alturas en cada inserción
     */
    public calculateHeight(tree: Node|null): number{
        if(tree !== null) {
            const left: number = this.calculateHeight(tree.left)
            const right: number = this.calculateHeight(tree.right)
            tree.height = (left >= right ? left : right) + 1;
            return tree.height
        }
        return 0;
    }
}

const keys: number[] = [1, 2, 4, 6, 7, 8, 10, 95, 100, 3];
let tree: Node = new Node(5);
let bt: BinaryTree = new BinaryTree();
keys.forEach(element => {
    bt.insertRecursively(element,tree);
});

bt.inOrder(tree);
bt.postOrder(tree);
bt.preOrder(tree);
console.log("-------------------------------------------------------------------------------")
const search = bt.search(5,tree)
console.log(search, " nodo");
bt.calculateHeight(search)
console.log(search?.height, "altura");
