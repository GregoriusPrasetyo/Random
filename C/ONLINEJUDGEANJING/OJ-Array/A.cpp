#include <stdio.h>

int main() {
    int T;
    scanf("%d", &T);
    for (int tc = 1; tc <= T; tc++) {
        int n;
        scanf("%d", &n);
        int a[200], cnt[201] = {0};
        for (int i = 0; i < n; i++) {
            scanf("%d", &a[i]);
            cnt[a[i]]++;
        }

        int result = 0;
        for (int i = 0; i < n; i++) {
            int x = a[i], ok = 0;
            for (int p = 1; p <= x / 2 && !ok; p++) {
                int q = x - p;
                if (p == q) {
                    if (cnt[p] >= 2) ok = 1;
                } else if (cnt[p] >= 1 && cnt[q] >= 1) {
                    ok = 1;
                }
            }
            result += ok;
        }
        printf("Case #%d: %d\n", tc, result);
    }
    return 0;
}