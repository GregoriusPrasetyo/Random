#include <stdio.h>

int main(){
    int T;
    scanf("%d", &T);
    for(int i=1; i<=T; i++){
        //printf("%d",i);
        int long long n;
        int x;
        scanf("%lld",&n);
        if (n<=1){
            break;
            
        } else {
            for (int j=1; j<=n; j++){
                if (n%i==0){
                    x++;
                }
            } 
        if (x == 2){
            printf("PRIME\n");
        } else{
            printf("NOT PRIME\n");
        }
        }
        
    }
    return 0;
    
}