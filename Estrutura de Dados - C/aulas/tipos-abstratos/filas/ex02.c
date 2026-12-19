#include <stdio.h>
#include <string.h>

#define MAX 10
#define NORMAL 1
#define PRIORITARIO 2

typedef struct
{
    char nome[50];
    int codigo;
    int prioridade;
} Pessoa;

typedef struct
{
    Pessoa dados[MAX];
    int quantidade;
} Fila;

void inicializar(Fila *f)
{
    f->quantidade = 0;
}

int estaVazia(Fila *f)
{
    return f->quantidade == 0;
}

int estaCheia(Fila *f)
{
    return f->quantidade == MAX;
}

int inserirNormal(Fila *f, Pessoa p)
{

    if (estaCheia(f))
    {
        printf("Fila cheia!\n");
        return 0;
    }

    p.prioridade = NORMAL;

    f->dados[f->quantidade] = p;
    f->quantidade++;

    return 1;
}

int inserirPrioritario(Fila *f, Pessoa p)
{

    int i;

    if (estaCheia(f))
    {
        printf("Fila cheia!\n");
        return 0;
    }

    p.prioridade = PRIORITARIO;

    i = f->quantidade;

    while (i > 0 &&
           f->dados[i - 1].prioridade == NORMAL)
    {

        f->dados[i] = f->dados[i - 1];
        i--;
    }

    f->dados[i] = p;
    f->quantidade++;

    return 1;
}

int remover(Fila *f, Pessoa *p)
{

    int i;

    if (estaVazia(f))
    {
        printf("Fila vazia!\n");
        return 0;
    }

    *p = f->dados[0];

    for (i = 0; i < f->quantidade - 1; i++)
    {
        f->dados[i] = f->dados[i + 1];
    }

    f->quantidade--;

    return 1;
}

int consultarInicio(Fila *f, Pessoa *p)
{

    if (estaVazia(f))
    {
        printf("Fila vazia!\n");
        return 0;
    }

    *p = f->dados[0];

    return 1;
}

void exibirPessoa(Pessoa p)
{

    printf("Nome: %s | Codigo: %d | ",
           p.nome, p.codigo);

    if (p.prioridade == PRIORITARIO)
    {
        printf("Prioridade: Prioritaria\n");
    }
    else
    {
        printf("Prioridade: Normal\n");
    }
}

void exibirFila(Fila *f)
{

    int i;

    if (estaVazia(f))
    {
        printf("Fila vazia!\n");
        return;
    }

    for (i = 0; i < f->quantidade; i++)
    {
        exibirPessoa(f->dados[i]);
    }
}

int main()
{
    Fila f;
    Pessoa primeiro;

    Pessoa p1 = {"Ana", 101, NORMAL};
    Pessoa p2 = {"Bruno", 102, NORMAL};
    Pessoa p3 = {"Carla", 103, PRIORITARIO};
    Pessoa p4 = {"Diego", 104, PRIORITARIO};
    Pessoa p5 = {"Elisa", 105, NORMAL};

    inicializar(&f);

    inserirNormal(&f, p1);
    inserirNormal(&f, p2);
    inserirPrioritario(&f, p3);
    inserirPrioritario(&f, p4);
    inserirNormal(&f, p5);

    printf("\nFila inicial:\n");
    exibirFila(&f);

    if (consultarInicio(&f, &primeiro))
    {
        printf("\nPrimeira pessoa da fila:\n");
        exibirPessoa(primeiro);
    }

    if (remover(&f, &primeiro))
    {
        printf("\nPessoa removida:\n");
        exibirPessoa(primeiro);
    }

    printf("\nFila depois da remocao:\n");
    exibirFila(&f);

    return 0;
}
