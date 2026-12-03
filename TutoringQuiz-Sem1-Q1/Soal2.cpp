#include <stdio.h>
int main(){
    int n, result = 0, angka;
    scanf("%d ", &n);
    for(int i = 0; i<n;i++){
        scanf("%d",&angka);
        result += angka;

        if (result>=100){
            result = (result/100)+(result/10%10)+(result%10);
        } 
        if (result>=10){
            result = (result/10)+(result%10);
        }
       
    }
    printf("%d\n",result);
    return 0;
}