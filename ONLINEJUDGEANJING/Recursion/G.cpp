#include <stdio.h>
#include <string.h>
#include <ctype.h>

int dx[8] = {1, 2, 2, 1, -1, -2, -2, -1};
int dy[8] = {2, 1, -1, -2, -2, -1, 1, 2};

int knight(int sx, int sy, int tx, int ty){
    int dist[9][9];
    memset(dist, -1, sizeof dist);      // -1 artinya belom pernah dipijak kotaknye

    int qx[64], qy[64];
    int head = 0, tail = 0;

    dist[sx][sy] = 0;
    qx[tail] = sx; qy[tail] = sy; tail++;

    while (head < tail){
        int x = qx[head], y = qy[head];
        head++;

        if (x == tx && y == ty) return dist[x][y];

        for (int k = 0; k < 8; k++){
            int nx = x + dx[k];
            int ny = y + dy[k];
            if (nx >= 1 && nx <= 8 && ny >= 1 && ny <= 8 && dist[nx][ny] == -1){
                dist[nx][ny] = dist[x][y] + 1;
                qx[tail] = nx; qy[tail] = ny; tail++;
            }
        }
    }
    return -1;
}

int main(){
    int T;
    scanf("%d", &T);

    for (int i = 1; i <= T; i++){
        char c1, c2;
        int y1, y2;
        scanf(" %c%d %c%d", &c1, &y1, &c2, &y2);

        int x1 = toupper(c1) - 'A' + 1;
        int x2 = toupper(c2) - 'A' + 1;

        printf("Case #%d: %d\n", i, knight(x1, y1, x2, y2));
    }
    return 0;
}