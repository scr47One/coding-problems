package dailycodingproblems;

public class Dcp6 {
    public static void main(String[] args) {
        /*
         ? HARD // TODO: Estudiar estructuras de datos.
         * An XOR linked list is a more memory efficient doubly linked list. 
         * Instead of each node holding next and prev fields, it holds a field named both, which is an XOR of the next node and the previous node. 
         * Implement an XOR linked list; it has an add(element) which adds the element to the end, and a get(index) which returns the node at index.
         * If using a language that has no pointers (such as Python), you can assume you have access to get_pointer and dereference_pointer functions 
         * that converts between nodes and memory addresses.
         */
    }
}

class NodeTree {
    //Create a class Node with fields data and both
    int data;
    int both;

    //Create a constructor of class with a data param
    //Set the inital values of data and both
    public NodeTree(int data) {
        this.data = data;
        this.both = 0;
    }
}

class XORLinkedList {

    NodeTree head;
    NodeTree tail;

    public XORLinkedList() {
        this.head = null;
        this.tail = null;
    }

    //Create a method called add with a param of type Node
    //In this method insert a new element at the end of the list
    public void add(NodeTree node) {
        if(this.head == null) {
            this.head = node;
            this.tail = node;
        } else {
            int prev = System.identityHashCode(this.tail);
            node.both = prev ^ 0;
        }
    }

    //Create a function that returns a Node at the index in the param
    public NodeTree get(int index) {
        return new NodeTree(0);
    }

}
