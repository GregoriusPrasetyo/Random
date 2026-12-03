#include <stdio.h>

long long a[100005];
int n;

void walk(int i, long long sum){
    sum += a[i];
    if (2 * i > n){              // kaga ada cabang
        printf("%lld\n", sum);
        return;
    }
    walk(2 * i, sum);            // Cabang kiri
    if (2 * i + 1 <= n){
        walk(2 * i + 1, sum);    // Cabang kanan
    }
}

int main(){
    int t;
    scanf("%d", &t);
    for (int c = 1; c <= t; c++){
        scanf("%d", &n);
        for (int j = 1; j <= n; j++){
            scanf("%lld", &a[j]);
        }
        printf("Case #%d:\n", c);
        walk(1, 0);
    }
    return 0;
}