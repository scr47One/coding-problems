package eazy;

public class Dcp8 {

    Tree nTree;
    public static void main(String[] args) {
        Dcp8 exDcp8 = new Dcp8();
        exDcp8.buildTree();
        exDcp8.treeLoop(exDcp8.nTree.root);
        /*
            ? EASY 1h 1h
         * A unival tree (which stands for "universal value") is a tree where all nodes under it have the same value.
         * Given the root to a binary tree, count the number of unival subtrees.
         * For example, the following tree has 5 unival subtrees:
         *   0
         *  / \
         * 1   0
         *    / \
         *   1   0
         *  / \
         * 1   1
         */

        
        //? get the count of the leaf nodes in the whole tree
        //? recursively loop through the tree
        //? verify if had children, if true compare the value of the children with the parent one, if yes is a univalue subtree
        //? if not count 1 (that means the node is a leaf)
        System.out.println(exDcp8.sum);
    }

    int sum = 0;

    boolean treeLoop(NodeTree node) {
        if(node == null) {
            return false;
        }
        
        int l, r, root;
        boolean bl, br;
        bl = treeLoop(node.getLeft());
        br = treeLoop(node.getRight());

        if(bl || br) {
            //if had children, verify if the values are the same or null
            root = node.getValue();
            l = node.getLeft() != null ? node.getLeft().getValue() : -1;
            r = node.getRight() != null ? node.getRight().getValue() : -1;
            System.out.println("root = " + root + " l= "+l + " r= "+r);
            if ( (root == l && r == -1) || (root == r && l == -1) || r == l && root == r) {
                System.out.println(" verdadero ");
                sum++;
            }
        } else {
            //if exists but don't have children is a leaf
            System.out.println("rama + 1 " + sum);
            sum++;
        }

        return true;
    }

    public void buildTree() {
        this.nTree = new Tree(new NodeTree(0));

        this.nTree.root.setLeft(new NodeTree(1));
            this.nTree.root.getLeft().setLeft(new NodeTree(1));
            this.nTree.root.getLeft().setRight(new NodeTree(1));

        this.nTree.root.setRight(new NodeTree(0));
            this.nTree.root.getRight().setLeft(new NodeTree(1));
                this.nTree.root.getRight().getLeft().setLeft(new NodeTree(1));
                this.nTree.root.getRight().getLeft().setRight(new NodeTree(1));
            this.nTree.root.getRight().setRight(new NodeTree(0));
    };
}

class Tree {

    NodeTree root;

    public Tree(NodeTree root) {
        this.root = root;
    }
}

class NodeTree {

    private int value = -1;

    private NodeTree left, right;

    public NodeTree(int  value) {
        this.value = value;
    }

    public int getValue() {
        return value;
    }

    public void setValue(int value) {
        this.value = value;
    }

    public NodeTree getLeft() {
        return left;
    }

    public void setLeft(NodeTree left) {
        this.left = left;
    }

    public NodeTree getRight() {
        return right;
    }

    public void setRight(NodeTree right) {
        this.right = right;
    }

}
/*
    * Escalabilidad: 6/10
    * Legibilidad: 7/10
    * Eficiencia: 8/10
    * Correctitud general: 6/10
    * Buenas prácticas: 5/10
 */