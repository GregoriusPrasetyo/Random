#include <stdio.h>
#include <string.h>

int main(){
    // backward words
    char a[11];
    scanf("%[^\n]", a);getchar();
    int length = strlen(a);
    for (int i=length-1; i>=0;i--){
        printf("%c", a[i]);
    }
    printf("\n\n\n");

    //palindrome
    char b[11];
    int Lenght = strlen(b);
    int j = Lenght-1;
    
    
    return 0;
}