#include <stdio.h>

void repeat(char ch, int times) {
    for (int i = 0; i < times; i++) {
        putchar(ch);
    }
}

int main() {
    int t;
    scanf("%d", &t);

    for (int tc = 1; tc <= t; tc++) {
        int a, b, c, d, e, f;
        scanf("%d %d %d %d %d %d", &a, &b, &c, &d, &e, &f);

        printf("Case #%d: ", tc);
        repeat('a', a);
        repeat('s', b);
        repeat('h', c);
        repeat('i', d);
        repeat('a', e);
        repeat('p', f);
        printf("\n");
    }

    return 0;
}