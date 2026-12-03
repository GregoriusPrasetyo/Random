#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    long long total = 1LL << n;   // 2^n
    printf("%lld\n", total - 1);  

    return 0;
}