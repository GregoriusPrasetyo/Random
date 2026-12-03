#include <stdio.h>
int main(){
    int x=0;
    int y=0;
    scanf("%d %d",&x, &y);

    for (int i=0;i<x;x++){
        printf("*");
        for (int j=0;j<y;y++){
            printf("*");
        }
        
    }

    return 0;
}