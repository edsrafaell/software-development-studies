
#include <stdio.h>

#define MAX 10
#define NORMAL 0
#define PRIORITARIO 1

typedef struct
{
    char nome[30];
    int codigo;
    int prioridade;
} Atendimento;

typedef struct
{
    Atendimento dados[MAX];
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

int inserirNormal(Fila *f, Atendimento a)
{

    if (estaCheia(f))
    {
        printf("Fila cheia!\n");
        return 0;
    }

    a.prioridade = NORMAL;

    f->dados[f->quantidade] = a;
    f->quantidade++;

    return 1;
}

int removerInicio(Fila *f, Atendimento *a)
{

    int i;

    if (estaVazia(f))
    {
        printf("Fila vazia!\n");
        return 0;
    }

    *a = f->dados[0];

    for (i = 0; i < f->quantidade - 1; i++)
    {
        f->dados[i] = f->dados[i + 1];
    }

    f->quantidade--;

    return 1;
}

int consultarPrimeiro(Fila *f, Atendimento *a)
{

    if (estaVazia(f))
    {
        printf("Fila vazia!\n");
        return 0;
    }

    *a = f->dados[0];

    return 1;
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

        printf("Nome: %s | Codigo: %d | Prioridade: ",
            f->dados[i].nome,
            f->dados[i].codigo);

        if (f->dados[i].prioridade == PRIORITARIO)
        {
            printf("Prioritario\n");
        }
        else
        {
            printf("Normal\n");
        }
    }
}

int inserir_prioridade(Fila *f, Atendimento a)
{

    int i;
    int posicao = 0;

    if (estaCheia(f))
    {
        printf("Fila cheia!\n");
        return 0;
    }

    a.prioridade = PRIORITARIO;

    while (posicao < f->quantidade &&
        f->dados[posicao].prioridade == PRIORITARIO)
    {

        posicao++;
    }

for (i = f->quantidade; i > posicao; i--)
    {
        f->dados[i] = f->dados[i - 1];
    }

    f->dados[posicao] = a;
    f->quantidade++;

    return 1;
}

int main()
{

    Fila f;

    Atendimento removido, primeiro;

    Atendimento A = {"A", 1, NORMAL};
    Atendimento B = {"B", 2, NORMAL};
    Atendimento C = {"C", 3, PRIORITARIO};
    Atendimento D = {"D", 4, NORMAL};
    Atendimento E = {"E", 5, PRIORITARIO};
    Atendimento F = {"F", 6, NORMAL};
    Atendimento G = {"G", 7, PRIORITARIO};
    Atendimento H = {"H", 8, PRIORITARIO};

    inicializar(&f);

    inserirNormal(&f, A);
    inserirNormal(&f, B);
    inserir_prioridade(&f, C);
    inserirNormal(&f, D);
    inserir_prioridade(&f, E);
    inserirNormal(&f, F);
    inserir_prioridade(&f, G);

    printf("\nFila depois das sete insercoes:\n");
    exibirFila(&f);

    if (consultarPrimeiro(&f, &primeiro))
    {
        printf("\nPrimeiro da fila: %s\n", primeiro.nome);
    }

    if (removerInicio(&f, &removido))
    {
        printf("\nRemovido: %s\n", removido.nome);
        exibirFila(&f);
    }

    if (removerInicio(&f, &removido))
    {
        printf("\nRemovido: %s\n", removido.nome);
        exibirFila(&f);
    }

    if (removerInicio(&f, &removido))
    {
        printf("\nRemovido: %s\n", removido.nome);
        exibirFila(&f);
    }

    inserir_prioridade(&f, H);

    printf("\nFila depois da nova insercao prioritaria:\n");
    exibirFila(&f);

    return 0;
}
