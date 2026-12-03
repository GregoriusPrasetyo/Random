#include <stdio.h>  
#include <string.h>

int main(){
    int tc;
    scanf("%d", &tc);
    for (int i=0; i < tc; i++){
        char s[501];
        scanf("%[^\n]", s);getchar();
        int lenght = strlen(s);
        for (int j=0; j < lenght; j++){
            printf("%c", s);
        }
    }
    return 0;
}