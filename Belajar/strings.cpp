#include <stdio.h>
#include <string.h>

int main(){
    char s[101];
    scanf("%s", s);getchar();
    //printf("%zu", strlen(s));
    //printf("\n");
    for (int i=0; i<strlen(s);i--){ //looping for displaying string a[0]-a[10]
        printf("%c\n", s[101]--);// start from a[0]
    }
}