#include <stdio.h>

int main() {
    char x[3];
    int order[3];

    scanf(" %c %c %c", &x[0], &x[1], &x[2]);

    for (int i = 0; i < 3; i++) {
        int smaller = 0;
        for (int j = 0; j < 3; j++) {
            if (x[j] < x[i]) {
                smaller++;
            }
        }
        order[smaller] = i + 1;  
    }

    printf("%d %d %d\n", order[0], order[1], order[2]);

    return 0;
}