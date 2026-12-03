#include <stdio.h>

int main(){
    int T, a, b, result;
    scanf("%d",&T);
    for(int i=0;i<T;i++){
        scanf("%d %d",&a,&b);
        result=a*b;
    }
    printf("%d", result);

    return 0;
}