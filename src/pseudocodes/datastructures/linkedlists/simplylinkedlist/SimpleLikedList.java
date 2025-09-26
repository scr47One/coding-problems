package datastructures.linkedlists.simplylinkedlist;

public class SimpleLikedList {

    private Node tail, head;

    void insertOnInit(Node node) {
        if(!this.isEmpty()) {
            this.head.setNext(node);
            this.head = node;
        } else {
            this.head = node;
            this.tail = node;
        }
    }

    void insertOnPoint(Node node, Node tail, int position) {
        if(!this.isEmpty()) {
            Node prevNode = getNodeAtPosition(position, tail);
            node.setNext(prevNode.getNext());
            prevNode.setNext(node);
        }
    } 

    Node getNodeAtPosition(int position, Node node) {
        if(position > 0 && node.getNext() != null) {
            node = getNodeAtPosition(--position, node.getNext());
        }
        return node;
    }

    Node searchNode(Node node, int val) {
        if(node.getValue() != val) {
            System.out.println(node.getValue());
            node = searchNode(node.getNext(), val);
        }
        return node;
    }

    public void insertEnd(Node node) {
        if(!this.isEmpty()) {
            node.setNext(this.tail);
            this.tail = node;
        } else {
            this.head = node;
            this.tail = node;
        }
    }

    public boolean isEmpty() {
        return this.head == null;
    };

    Node getHead() {
        return head;
    }

    void setHead(Node head) {
        this.head = head;
    }

    Node getTail() {
        return tail;
    }

    void setTail (Node tail) {
        this.tail = tail;
    }
    public static void main(String[] args) {
        SimpleLikedList sll = new SimpleLikedList();
        sll.insertOnInit(new Node(2));
        sll.insertOnInit(new Node(3));
        sll.insertOnInit(new Node(4));
        sll.insertOnInit(new Node(5));
        sll.insertOnInit(new Node(6));

        sll.insertOnPoint(new Node(0), sll.getTail(), 0);

        //System.out.println(sll.getNodeAtPosition(2,sll.getTail()).getValue());
        
        Node node = sll.searchNode(sll.getTail(), 3);
        
        System.out.println(node.getValue());

    }
}
;;
class Node {

    private Node next = null;
    private int value = 0;

    public Node(int value) {
        this.value = value;
    }

    public Node getNext() {
        return next;
    }

    public void setNext(Node next) {
        this.next = next;
    }

    public int getValue() {
        return value;
    }

    public void setValue(int value) {
        this.value = value;
    }
}

/**
 * | **Criterio**         | **Calificación** | **Comentario principal**                                |
| -------------------- | ---------------- | ------------------------------------------------------- |
| **Escalabilidad**    | 6/10             | Recursión innecesaria y manejo confuso de head/tail.    |
| **Legibilidad**      | 7/10             | Nombres poco claros y falta de comentarios.             |
| **Eficiencia**       | 5/10             | Recorridos O(n) que podrían optimizarse.                |
| **Correctitud**      | 6.5/10           | Hay riesgo de NPE y errores lógicos en inserciones.     |
| **Buenas prácticas** | 5/10             | Mejor encapsular, renombrar métodos y validar entradas. |
| **Dificultad**       | 7.5/10           | Es un ejercicio avanzado, pero perfectible.             |

 */
