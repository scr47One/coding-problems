package algorithms.merge;

public class Merge {
    public static void main(String[] args) {

        int[] A = {2, 4, 5, 7, 11, 9, 9, 10, 1, 2, 3, 6};
        int p = 0;
        int r = A.length - 1;
        A = mergeSort(A, p, r );
        
        for (int idx = 0; idx < A.length; idx++) {
            System.out.print("["+A[idx]+"]");
        }
        System.out.println();
    }

    static void merge(int[] A,int p,int q,int r) {
        
        int n1 = q - p + 1;
        int n2 = r - q;

        int[] L = new int[n1+1], R = new int[n2+1];

        for(int i = 0; i < n1; i++) {
            L[i] = A[p + i];
        }
        
        for(int j = 0; j < n2; j++) {
            R[j] = A[q + 1 + j];
        }

        L[n1] = Integer.MAX_VALUE;
        R[n2] = Integer.MAX_VALUE;

        int i = 0, j = 0;

        for(int k = p; k <= r; k++) {
            if(L[i] <= R[j]) {
                A[k] = L[i];
                i++;
            } else {
                A[k] = R[j];
                j++;
            }
        }
    }

    static int[] mergeSort(int[] A, int p, int r) {
        if ( p < r) {
            int q = Math.round((p + r)/2);
            mergeSort(A, p, q);
            mergeSort(A, q + 1, r);
            merge(A, p, q, r);
        }
        return A;
    }
}
