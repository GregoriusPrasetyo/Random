#include <stdio.h>
#include <string.h>

int main(){
    int T;
    scanf("%d", &T);
    for (int i = 0; i < T; i++){
        char s[1001];
        scanf(" %[^\n]", s);

        printf("Case #%d: ", i + 1);
        for (int j = strlen(s) - 1; j >= 0; j--){
            printf("%c", s[j]);
        }
        printf("\n");
    }
    return 0;
}