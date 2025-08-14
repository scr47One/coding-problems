package algorithms.linearsearch;

public class LinearSearch {

    public static void main(String[] args) {
        int[] A = { 5, 2, 4, 6, 1, 3 };
        search(7, A);
    }

    static void search(int v, int[] A) {
        int key = -1;
        for ( int i = 0; i < A.length; i++) {
            if(A[i] == v) {
                key = i;
                break;
            }
        }
        System.out.println(key);
    }
}
