#include <stdio.h>
#include <string.h>

int main() {
    int T;
    scanf("%d", &T);

    for (int tc = 1; tc <= T; tc++) {
        int n;
        char a, b;
        scanf("%d %c %c", &n, &a, &b);   // spaces skip whitespace before each %c

        static char S[16][1100];          // S[0..15]

        S[0][0] = a; S[0][1] = '\0';
        S[1][0] = b; S[1][1] = '\0';

        for (int k = 2; k <= n; k++) {
            strcpy(S[k], S[k - 1]);       // S[k-1]
            strcat(S[k], S[k - 2]);       // + S[k-2]
        }

        printf("Case #%d: %s\n", tc, S[n]);
    }
    return 0;
}