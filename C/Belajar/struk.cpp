#include <stdio.h>

struct Mhs{
    char name[101];
    char NIM[11];
    float IPK;
}mahasiswa;

int main(){
    int T;
    scanf("%d", &T);
    for (int i=0; i<T;i++){
        printf("\tDATA MAHASISWA\n");
        scanf("%[^\n]", mahasiswa.name);getchar();
        scanf("%s", mahasiswa.NIM);
        scanf("%f", &mahasiswa.IPK);
        printf("Nama: %s\nNIM: %s\nIPK: %.2f\n", mahasiswa.name,mahasiswa.NIM, mahasiswa.IPK);

    }
    return 0;
}