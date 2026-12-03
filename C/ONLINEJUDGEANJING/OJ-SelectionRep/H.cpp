#include <stdio.h>

int main() {
    int T;
    scanf("%d", &T);

    for (int tc = 1; tc <= T; tc++) {
        int A, B;
        scanf("%d %d", &A, &B);

        int total = A;      
        int kosong = A;      

        while (kosong >= B) {
            int botolBaru = kosong / B;          
            total += botolBaru;                 
            kosong = kosong % B + botolBaru;      
        }

        printf("Case #%d: %d\n", tc, total);
    }

    return 0;
}