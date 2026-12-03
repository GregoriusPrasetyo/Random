#include <stdio.h>

int main(){
    int T;
    scanf("%d", &T);
    for (int i=1; i<=T; i++){
        int a, b;
        scanf("%d %d", &a, &b);

        int res = 0, place = 1;
        while (a > 0 || b > 0) {
            long long d = (a % 10 + b % 10) % 10;
            res += d * place;
            place *= 10;
            a /= 10;
            b /= 10;   
        }
        printf("Case #%d: %d\n", i, res);
        
    }
}