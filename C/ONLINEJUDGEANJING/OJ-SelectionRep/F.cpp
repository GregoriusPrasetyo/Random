#include <stdio.h>

int main()
{
    int X = 3, T;
    scanf("%d", &T);
    for (int tc=1; tc <= T; tc++){
        scanf("%d", &X);
        for (int i = 0; i < X; i++) {   
            for (int j = 0; j < X- i - 1; j++)
            {
                printf(" ");
            }

            for (int k = 0; k < 2 * i + 1; k++)
            {
                printf("*");
            }
            printf("\n");
        }
    }
    
    return 0;
}