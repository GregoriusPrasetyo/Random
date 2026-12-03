#include <stdio.h>

long long count = 0;

long long f(int N) {
    if (N == 0) return 1;
    if (N == 1) return 2;

    if (N % 3 == 0) count++;          // count first
    if (N % 5 == 0) return N * 2;     // then the multiple-of-5 rule stops recursion

    return f(N - 1) + N + f(N - 2) + N - 2;
}

int main() {
    int T;
    scanf("%d", &T);
    for (int i = 0; i < T; i++) {
        int N;
        scanf("%d", &N);
        count = 0;
        long long result = f(N);
        printf("Case #%d: %lld %lld\n", i + 1, result, count);
    }
    return 0;
}