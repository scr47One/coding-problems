package dailycodingproblems.medium;


public class Dcp5 {
    /*
     ? MEDIUM
     * cons(a, b) constructs a pair, and 
     * car(pair) and cdr(pair) returns the first and last element of that pair. 
     * For example, 
     * car(cons(3, 4)) returns 3, and 
     * cdr(cons(3, 4)) returns 4.
     * Given this implementation of cons:
     * def cons(a, b):
     *  def pair(f):
     *      return f(a, b)
     *  return pair
     * Implement car and cdr.
    */

    public static void main(String[] args) {
        System.out.println("car = " + String.valueOf(car(new Cons(3, 4))));
        System.out.println("cdr = " + String.valueOf(cdr(new Cons(3, 4))));
    }

    static int car(Cons cons) {
        return cons.getPair().getA();
    }

    static int cdr(Cons cons) {
        return cons.getPair().getB();
    }

}

class Pair {

    private final int a, b;

    Pair(int a, int b) {
        this.a = a;
        this.b = b;
    }

    public int getA() {
        return a;
    }

    public int getB() {
        return b;
    }
}
class Cons {
    private final Pair pair;

    Cons(int a, int b) {
        this.pair = new Pair(a, b);
    }

    public Pair getPair() {
        return pair;
    }
}

/*
 * Escalabilidad: 7/10

Legibilidad: 8/10

Eficiencia: 9/10

Correctitud general: 8/10

Buenas prácticas: 8/10
 */