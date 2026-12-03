#include <stdio.h>

int main() {
	int tc;
	scanf("%d", &tc);
	for(int x = 0; x < tc; x++){
		int n;
		scanf("%d", &n); getchar();
		
		for(int i = 0; i < n * 2 - 1; i++) {
			
			int space; 
			
			if (i < n) {
				space = 2 * i + 1;
			}
			else {
				space = 2 * (2 * n - i) - 3;
			}
			
			for(int j = 0; j < space; j++) {
				printf(" ");
			}
			
			for(int j = 0; j < n * 2 - space; j++) {
				if(i == 0 || i == n * 2 - 2 || j == 0 || j == n * 2 - space - 1) {
					printf("* ");
				}
				else {
					printf("  ");
				}
			}
			printf("\n");
		}
	}
	
}
// n = 3
// * * * * *  
//   *   * 
//     * 
//   *   * 
// * * * * * 

//01234 (j) (i)
//*****     0
// * *      1 --> 1, 3
//  *       2 --> 5
// * *      3 --> 1, 3
//*****     4
