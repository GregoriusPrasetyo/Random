#include <stdio.h>

int a[100005], tmp[100005];

/*void merge( int L, int M, int R){
	int i=L,j=M+1,k=L;
	
	while (i<=M && j<=R){
		if(a[i]<a[j])tmp[k++]=a[i++];//
		else tmp[k++] = a[j++]; 
	}
	
	while (i<=M) tmp[k++] = a[i++]; 
	while (j<=R) tmp[k++]=a[j++];
	
	for (k=L; k<=R;i++)a[k] = tmp[k];
	
}*/

/*void mergeSort(int L, int R){
	if(L>=R) return;
	int M = (L+R)/2;
	
	//divide
	mergeSort(L, M);//belah kiri
	mergeSort(M+1 , R);
	
	//conquer
	merge(L,M,R);
}*/

//int linearSearch(int a[], int n, int k){
//	//linear search
//	for (int i=0; i<n; i++){
//		if (a[i]==k)return i+1;
//	}return -1;
//}

int binarySearch(int n, int q){
	int l=0; //search dari ujung kiri
	int r = n-1; //search dari ujung kanan
	int ans=-1;// kalo ga nemu return -1
	while(l <= r){
		int m = (l+r)/2;
		if(a[m]==q){
			ans = m;
			r = m-1;//left
		}
		else if(a[m]<q){
			l = m+1;//buang yang setengah dari kiri
		} 
		else{
			r = m-1;
		}
	}
	if (ans == -1) return -1;
	return ans + 1;
}

int main(){
	
	int n, m; // n = elements, m = query
	scanf("%d %d", &n, &m);
	for (int i=0;i<n;i++)scanf("%d", &a[i]);
	
	//mergeSort(0,n-1);
	
	for (int i=0; i<m;i++){
		int q;
		scanf("%d", &q);
		printf("%d\n", binarySearch(n,q));
	}
	return 0;
}
