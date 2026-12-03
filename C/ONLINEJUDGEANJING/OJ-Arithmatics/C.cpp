#include <stdio.h>

int main(){
    int x;
    double y;
    scanf("%d %lf", &x, &y);
    
    double g = 1 + y / 100;
    double result = x * g * g * g;

    printf("%.2lf\n", result);

    return 0;
}