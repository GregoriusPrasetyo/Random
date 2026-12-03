#include <stdio.h>

int main() {
    int a, b, c, d;

    for (int i = 0; i < 3; i++) {
        scanf("%d %d %d %d", &a, &b, &c, &d);

        double total = 2 * (a / 1.0)
                     + 4 * (b / 2.0)
                     + 6 * (c / 3.0)
                     + 4 * (d / 4.0);

        printf("%.2f\n", total);
    }

    return 0;
}