#include <stdio.h>

int gcd(int a, int b) {
    while (b != 0) {
        int temp = a % b;
        a = b;
        b = temp;
    }
    return a;
}

int main() {
    int t;
    scanf("%d", &t);

    for (int tc = 1; tc <= t; tc++) {
        int n;
        scanf("%d", &n);

        int result = 0;
        for (int i = 0; i < n; i++) {
            int x;
            scanf("%d", &x);
            result = gcd(result, x);
        }

        printf("Case #%d: %d\n", tc, result);
    }

    return 0;
}