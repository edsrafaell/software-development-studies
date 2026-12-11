#include <stdio.h>

void contar(int numero){
    if (numero == 0)
    {
        return ;
    } else {
    printf("%d\n", numero);
    contar(numero -1);
}}

int main(){
    contar(5);
    return 0;
}
