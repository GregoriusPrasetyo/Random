#include <stdio.h>

int main(){
    char row[11];
    char col[11];
    int n=5;
    printf("\n");
    for (int i=1; i<=n;i++){
        for(int j=1; j<=n+1;j++){
            printf("%d %d", i+4, j+4);
        }
        printf("\n");
    }
    printf("\n");
    return 0;


}