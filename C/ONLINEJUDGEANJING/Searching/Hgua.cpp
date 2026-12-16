#include <stdio.h>
#include <string.h>

struct Player{
	char T[21];
	int S;
};

Player P[90005], tmp[90005];

void merge( int L, int M, int R){
	int i=L,j=M+1,k=L;
	
	while (i<=M && j<=R){
		if(P[i].S > P[j].S || 
		  (P[i].S == P[j].S && strcmp(P[i].T, P[j].T)<=0)) tmp[k++]=P[i++];
		else tmp[k++] = P[j++]; 
	}
	
	while (i<=M) tmp[k++] = P[i++]; 
	while (j<=R) tmp[k++]=P[j++];
	
	for (k=L; k<=R;i++)P[k] = tmp[k];
}

void mergeSort(int L, int R){
	if(L>=R) return;
	int M = (L+R)/2;
	
	//divide
	mergeSort(L, M);//belah kiri
	mergeSort(M+1 , R);
	
	//conquer
	merge(L,M,R);
}



int main(){
	int tc;
	scanf("%d", &tc);
	
	for (int i=0;i<tc;i++){
		scanf("%[^\n] %d", P[i].T, &P[i].S);getchar();
	}
	
	mergeSort(0, tc-1);
	
	for (int i=0;i<tc;i++){
		printf("%s %d\n", P[i].T, P[i].S);
	}
	return 0;
}
