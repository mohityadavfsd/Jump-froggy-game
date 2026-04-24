#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    if (scanf("%d", &n) != 1 || n <= 0) {
        printf("{\"jumps\":0,\"path\":[]}");
        return 0;
    }

    int *arr = (int *)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &arr[i]) != 1) arr[i] = 0;
    }

    if (n == 1) {
        printf("{\"jumps\":0,\"path\":[0]}");
        free(arr);
        return 0;
    }

    if (arr[0] == 0) {
        printf("{\"jumps\":-1,\"path\":[0]}");
        free(arr);
        return 0;
    }

    int *path = (int *)malloc(sizeof(int) * n);
    int pathLen = 0;

    int maxReach = arr[0];
    int step = arr[0];
    int jumps = 1;

    int bestIndex = 0;
    int bestReach = 0;

    path[pathLen++] = 0;

    for (int i = 1; i < n; i++) {

        if (i == n - 1) {
            path[pathLen++] = i;

            printf("{\"jumps\":%d,\"path\":[", jumps);
            for (int k = 0; k < pathLen; k++) {
                if (k) printf(",");
                printf("%d", path[k]);
            }
            printf("]}");

            free(arr);
            free(path);
            return 0;
        }

        if (i + arr[i] > bestReach) {
            bestReach = i + arr[i];
            bestIndex = i;
        }

        if (i + arr[i] > maxReach)
            maxReach = i + arr[i];

        step--;

        if (step == 0) {
            jumps++;

            if (i >= maxReach) {
                printf("{\"jumps\":-1,\"path\":[]}");
                free(arr);
                free(path);
                return 0;
            }

            path[pathLen++] = bestIndex;

            step = maxReach - i;
            bestReach = 0;
        }
    }

    printf("{\"jumps\":-1,\"path\":[]}");
    free(arr);
    free(path);
    return 0;
}