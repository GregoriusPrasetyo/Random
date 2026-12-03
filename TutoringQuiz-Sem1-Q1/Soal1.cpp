#include <stdio.h>

int main(){
    char passkey[301];
    scanf("%s", passkey);

    for(int i=0; passkey[i]!= '\0'; i++){
        char c = passkey[i];
        if (c >= 'a' && c < 'z'){
            c = ((c-'a'+5)%26)+'a';
        } else if (c >= 'A' && c < 'Z'){
            c =((c-'A'+5)%26)+'A';
        } 
        
        printf("%c", c);
    }
    printf("\n");

    return 0;
}