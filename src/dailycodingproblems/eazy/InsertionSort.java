package algorithms.insertionsort;

public class InsertionSort {

    public static void main(String[] args) {
        int[] A = { 5, 2, 4, 6, 1, 3 };
        sort(A);
    }

    static void sort(int[] A) {
        for (int j = 0; j < A.length; j++) {
            int key = A[j];
            int i = j - 1;
            while (i >= 0 && A[i] > key) {
                A[i + 1] = A[i];
                i--;
            }
            A[i + 1] = key;
        }
        for (int i = 0; i < A.length; i++) {
            System.out.print(A[i] + ", ");
        }
        System.out.println();
    }

    
}
