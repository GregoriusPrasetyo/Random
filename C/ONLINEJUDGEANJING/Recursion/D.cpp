#include <stdio.h>

long long ngitungLagi(long long N){
    if (N==1) return 1;
    if (N%2==0){
        return ngitungLagi(N/2);
    } else{
        return ngitungLagi(N/2) + ngitungLagi(N+1);
    }
    
}

int main(){
    int T;
    scanf("%d", &T);
    for (int i=1; i<=T;i++){
        long long N;
        scanf("%lld", &N);
        printf("Case #%d: %lld\n", i,ngitungLagi(N));
    }
    return 0;
}