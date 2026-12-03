#include <stdio.h>

int main() {
    int n, ok = 1;
    int row[101][101] = {0};   
    int col[101][101] = {0};   

    scanf("%d", &n);

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            int v;
            scanf("%d", &v);

            if (row[i][v] || col[j][v]) {
                ok = 0;
            }
            row[i][v] = 1;
            col[j][v] = 1;
        }
    }

    printf(ok ? "Yay\n" : "Nay\n");
    return 0;
}