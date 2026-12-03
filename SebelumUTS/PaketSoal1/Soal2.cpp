#include <stdio.h>

/*Seorang penyihir bernama Luna menemukan sebuah pesan rahasia yang terdiri dari huruf kapital. 
Luna ingin mengetahui berapa banyak kata target yang dapat dibentuk dari pesan tersebut.
Setiap karakter hanya boleh digunakan satu kali. Kata target dapat dibentuk dengan 
mengambil karakter dari posisi mana pun dalam pesan, tetapi karakter yang sama tidak boleh 
digunakan kembali. Bantulah Luna menghitung jumlah maksimum kata target yang dapat dibentuk.*/
int main(){
    char s[100] = "HALO DUNIA";
    int hitung[26] = {0};   // semua mulai dari 0

for (int i = 0; s[i] != '\0'; i++) {
    if (s[i] >= 'A' && s[i] <= 'Z') {
            hitung[s[i] - 'A']++;
        }
    }

    for (int i = 0; i < 26; i++) {
        if (hitung[i] > 0) {
            printf("%c = %d\n", 'A' + i, hitung[i]);
        }

}

