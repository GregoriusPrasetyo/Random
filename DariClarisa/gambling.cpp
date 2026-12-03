#include <stdio.h>


int main() {
	int n;
	scanf("%d", &n);
	
	int array[n][n];
	
	for(int i = 0; i < n; i++) {
		for(int j = 0; j < n; j++) {
			scanf("%d", &array[i][j]);
		}
	}
	
	int isValid = 1;
	for(int i = 0; i < n; i++) {
		int diagonal;
		int sum = 0;
		for(int j = 0; j < n; j++) {
			if(j == i) {
				diagonal = array[i][j];
			}
			else {
				sum = sum + array[i][j];
			}
		}
		
		if(diagonal > sum) {
			isValid = 1;
		}
		else {
			isValid = 0;
			break;
		}	
	}
	
	if(isValid == 1) {
		printf("JACKPOT!\n");
	}
	else {
		printf("Loss!\n");
	}
	return 0;
}
