#include <stdio.h>
#include <string.h>

int main(){
    char a[11]="abcdefgijk";
    int length = strlen(a);
    //printf("%c\n", a[1]); display single character
    for (int i=0; i < length;length--){ //looping for displaying string a[0]-a[10]
        printf("%c\n", a[11]++);// start from a[0]
    }
    return 0;

}