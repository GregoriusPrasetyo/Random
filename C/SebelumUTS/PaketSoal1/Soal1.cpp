#include <stdio.h>

/* Ada bocah namanya Riku. Sister satu ini lagi main game
MMORPG. Dia harus masuk dungeon untuk level up. RIku punya 
energi awal sebanyak E. Masing-masing dungeon bisa nambahin atau ngurangin
energi Riku sebanyak X. Riku pengen tau berapa banyak energi yang tersisa
setelah kelarin dungeon sebanyak T kali. Kalo energinya diatas 100, maka
sisa energinya 100. Kalo kurang dari 1, sisa energinya 0.*/

int main(){
    long long E;
    int T;
    printf("INPUT ENERGI AWAL: ");
    scanf("%lld", &E);
    printf("\n");
    printf("INPUT BANYAK RUANGAN DUNGEON: ");
    scanf("%d", &T);
    printf("\n");

    int result=E;
    for (int i=0; i<T; i++){
        int x;
        printf("INPUT PERUBAHAN ENERGI: ");
        scanf("%d",&x);
        result += x; 
    }
    if (result<1) printf("%d\n", result=0);
    else if(result >100)printf("%d\n", result=100);
    else printf("%d\n", result);
    return 0;
}