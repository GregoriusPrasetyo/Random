#include <stdio.h>

int main() {
    int T, N, X;
    scanf("%d", &T);

    for (int i = 1; i <= T; i++) {
        scanf("%d %d", &N, &X);
        X /= 2;            
        N = N / 2 - X;     
        printf("Case #%d: %d\n", i, X < N ? X : N);
    }


    /*
    tipe data, looping, conditions.string, array. 
    library: <string.h> dan <ctype.h>
    
    */

    return 0;
}