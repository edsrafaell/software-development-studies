#include <stdio.h>
#define MAX 5

typedef struct{
    int dados[MAX];
    int topo;
} Pilha;

void inicializando(Pilha *p){
    p-> topo = -1;
}

int estaVazia(Pilha *p){
    return p-> topo == -1;
}

int estaCheia(Pilha *p){
    return p-> topo == MAX-1;
}

void push(Pilha *p, int valor){
    if (estaCheia(p))
    {
        printf("Está cheia!");
        return;
    }

    p-> topo++;
    p-> dados[p-> topo] = valor;
}

void pop(Pilha *p){
    if (estaVazia(p))
    {
        printf("Está vazia!");
        return;
    }

    printf("Elemento removido: %d\n", p-> dados[p->topo]);
    p->  topo--;
}

void peek(Pilha *p) {
    if (estaVazia(p))
    {
        printf("Está vazia!");
        return;
    }

    printf("Topo: %d\n", p->dados[p->topo]);
}

void exibir(Pilha *p)
{
    if (estaVazia(p))
    {
        printf("Pilha vazia!\n");
        return;
    }

    for (int i = p->topo; i >= 0; i--)
    {
        printf("%d\n", p->dados[i]);
    }
}

int main()
{
    Pilha p;

    inicializando(&p);

    push(&p, 10);
    push(&p, 20);
    push(&p, 30);
    push(&p, 50);

    printf("Pilha:\n");
    exibir(&p);

    pop(&p);

    printf("\nNovo topo:\n");
    peek(&p);

    return 0;
}
