package medium;

public class Dcp7 {
    public static void main(String[] args) {
        /*
         ? MEDIUM
         * Given the mapping a = 1, b = 2, ... z = 26, and an encoded message, 
         * count the number of ways it can be decoded.
         * For example, the message '111' would give 3, 
         * since it could be decoded as 'aaa', 'ka', and 'ak'.
         */
        System.out.println(decodableForms(111));
    }

    //first create a method that receive a number as a param 
    static int decodableForms(int message)  {
        int sum = 0;
        //check if the number is not bigger than 999
        if(message <= 999 && message > 9) {
            sum++;
            int[] arr = new int[3];

            arr[2] = 0;
            int left = 0;
            int right = 0;

            if(message > 99) {
                arr[2] = message / 100;
                arr[1] = (message - (arr[2] * 100) ) / 10;
                arr[0] = message - (arr[1]*10) - (arr[2]*100);
                left = arr[0] + (arr[1] * 10);
                right = (arr[2] * 10) + (arr[1]);

            } else {
                arr[1] = message / 10;
                arr[0] = message - (arr[1] * 10);
            }

            //check if the pairs left and right are smallers than 26
            if (left <= 26 ) {
                sum++;
            }

            if (right <= 26 && right > 0) {
                sum++;
            }
            //if yes count 1
            //do a sum and return that value
        }
        return sum;
    }

}

/*
 * Escalabilidad: 4/10

Legibilidad: 6/10

Eficiencia: 7/10

Correctitud general: 5/10

Buenas prácticas: 4/10

Dificultad: Básico–Intermedio
 */