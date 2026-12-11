#include <stdio.h>
#include <string.h>

int main(){
    // backward words
    char a[11]="Grego"; //outcome -> ogerG
    //scanf("%[^\n]", a);getchar();
    int len = strlen(a);
    for(int i=len-1;i>=0;i--){
        printf("%c", a[i]);
    }printf("\n");
    
    
    /*
        G r e g o
        0 1 2 3 4

        o g e r G
        4 3 2 1 0
    */
    
    return 0;
}