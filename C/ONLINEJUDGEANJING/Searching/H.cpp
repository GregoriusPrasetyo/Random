#include<stdio.h>
#include<string.h>

struct Player{
	int S;
	char T[21];
};

void merge(Player arr[], int left, int mid, int right){
	int i=left, j=mid+1, k=0;
	Player temp[right - left + 1];
	
	while(i<=mid && j<=right){
		int condT = strcmp(arr[j].T, arr[i].T);
		if(arr[j].S > arr[i].S || arr[j].S == arr[i].S && condT == -1) temp[k++] = arr[j++]; //descending
		else temp[k++] = arr[i++];
	}
	while(i<=mid) temp[k++] = arr[i++];
	while(j<=right) temp[k++] = arr[j++];
	
	for(int i=0; i<k; i++){
		arr[left+i] = temp[i];
	}
}

void mergeSort(Player arr[], int left, int right){
	if(left >= right) return;
	int mid = (left + right) / 2;
	mergeSort(arr, left, mid);
	mergeSort(arr, mid+1, right);
	
	merge(arr, left, mid, right);
}

void mergeByName(Player arr[], int left, int mid, int right){
	int i=left, j=mid+1, k=0;
	Player temp[right - left + 1];
	
	while(i<=mid && j<=right){
		int condT = strcmp(arr[j].T, arr[i].T);
		if(condT==-1 || condT==0 && arr[j].S > arr[i].S) temp[k++] = arr[j++]; 
		else temp[k++] = arr[i++];
	}
	while(i<=mid) temp[k++] = arr[i++];
	while(j<=right) temp[k++] = arr[j++];
	
	for(int x=0; x<k; x++){
		arr[left+x] = temp[x];
	}
}

void mergeSortByName(Player arr[], int left, int right){
	if(left >= right) return;
	
	int mid = (left + right) / 2;
	mergeSortByName(arr, left, mid);
	mergeSortByName(arr, mid+1, right);
	
	mergeByName(arr, left, mid, right);
}

int main(){
	int N;
	scanf("%d%*c", &N);
	Player arr[N];
	Player newArr[N];
	
	for(int i=0; i<N; i++){
		scanf("%s %d%*c", arr[i].T, &arr[i].S);
	}
	
	//handle highest score, same player
	mergeSortByName(arr, 0, N-1);
	int count=0;
	char save[21] = "";
	for(int i=0; i<N; i++){
		if(strcmp(arr[i].T, save) != 0){
			strcpy(save, arr[i].T);
			newArr[count++] = arr[i];
		}
	}
	N=count;
	
	//sorting yg tersisa sesuai soal
	mergeSort(newArr, 0, N-1);
	for(int i=0; i<N; i++){
		printf("%s [%d]\n", newArr[i].T, newArr[i].S);
	}
	
	
	// line 76-88 -> N log N + N-1 N log N + N;
	return 0;
}
