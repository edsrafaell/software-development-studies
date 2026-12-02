
/*
========================================================
ATIVIDADE DE POO — TRATAMENTO DE EXCEÇÕES EM TYPESCRIPT
QUESTÕES 1 A 12 + ATIVIDADE EXTRA
========================================================
*/

// ======================================================
// CLASSE DE EXCEÇÃO PERSONALIZADA
// ======================================================

class AplicacaoError extends Error {
    constructor(mensagem: string) {
        super(mensagem);
        this.name = "AplicacaoError";
    }
}


// ======================================================
// CLASSE CONTA
// QUESTÕES 3, 4, 5 E 6
// ======================================================

class Conta {
    private saldo: number = 0;
    public numero: string;

    constructor(numero: string, saldoInicial: number) {
        this.numero = numero;
        this.creditar(saldoInicial);
    }

    // QUESTÃO 5 — Método privado para validar valores
    private validarValor(valor: number): void {
        if (valor <= 0) {
            throw new AplicacaoError("Valor inválido.");
        }
    }

    // QUESTÃO 3 E 5 — Validação de crédito
    public creditar(valor: number): void {
        this.validarValor(valor);
        this.saldo += valor;
    }

    // QUESTÃO 4 E 5 — Validação de saque
    public sacar(valor: number): void {
        this.validarValor(valor);

        if (valor > this.saldo) {
            throw new AplicacaoError("Saldo insuficiente.");
        }

        this.saldo -= valor;
    }

    // QUESTÃO 6 — Transferência utilizando os métodos validados
    public transferir(contaDestino: Conta, valor: number): void {
        this.sacar(valor);
        contaDestino.creditar(valor);
    }

    public consultarSaldo(): number {
        return this.saldo;
    }
}


// ======================================================
// CLASSE POUPANCA
// QUESTÃO 7 — Utilização de instanceof
// ======================================================

class Poupanca extends Conta {

    public renderJuros(): void {
        const juros = this.consultarSaldo() * 0.01;
        this.creditar(juros);

        console.log("Rendimento aplicado com sucesso!");
    }
}


// ======================================================
// CLASSE BANCO
// QUESTÕES 1, 2 E 7
// ======================================================

class Banco {
    private contas: Conta[] = [];
    private limiteContas: number;

    constructor(limiteContas: number) {
        this.limiteContas = limiteContas;
    }

    // QUESTÃO 2 — Validação do limite de contas
    public inserir(conta: Conta): void {
        if (this.contas.length >= this.limiteContas) {
            throw new AplicacaoError("Limite de contas excedido.");
        }

        this.contas.push(conta);
    }

    public consultar(numero: string): Conta {
        const conta = this.contas.find(
            c => c.numero === numero
        );

        if (!conta) {
            throw new AplicacaoError("Conta não encontrada.");
        }

        return conta;
    }

    // QUESTÃO 1 — Crédito sem if/else para verificar nulidade
    public creditar(numero: string, valor: number): void {
        const conta = this.consultar(numero);
        conta.creditar(valor);
    }

    // QUESTÃO 1 — Saque sem if/else para verificar nulidade
    public sacar(numero: string, valor: number): void {
        const conta = this.consultar(numero);
        conta.sacar(valor);
    }

    // QUESTÃO 1 — Transferência sem if/else para verificar nulidade
    public transferir(
        numeroOrigem: string,
        numeroDestino: string,
        valor: number
    ): void {
        const contaOrigem = this.consultar(numeroOrigem);
        const contaDestino = this.consultar(numeroDestino);

        contaOrigem.transferir(contaDestino, valor);
    }

    // QUESTÃO 7 — Validação de tipo com instanceof
    public renderJuros(numero: string): void {
        const conta = this.consultar(numero);

        if (!(conta instanceof Poupanca)) {
            throw new AplicacaoError(
                "A conta não é uma poupança."
            );
        }

        conta.renderJuros();
    }
}


// ======================================================
// QUESTÃO 8 — EXCEÇÕES CHECADAS E NÃO CHECADAS
// ======================================================

/*
JAVA:

Exceções checadas:
- Precisam ser tratadas com try/catch ou declaradas com throws.
- Exemplo: IOException.

Exceções não checadas:
- Não exigem tratamento obrigatório na compilação.
- Exemplo: RuntimeException.

Vantagens das checadas:
- Obrigam o programador a considerar erros previsíveis.
- Facilitam a documentação dos métodos.

Desvantagens das checadas:
- Podem gerar muitos blocos try/catch.
- Aumentam a quantidade de código.

Vantagens das não checadas:
- Deixam o código mais simples.
- Permitem tratar erros em níveis superiores.

Desvantagens das não checadas:
- O programador pode esquecer de tratar erros.
- Algumas falhas aparecem somente durante a execução.

TYPESCRIPT:

O TypeScript segue o modelo de exceções do JavaScript.
Todas as exceções são não checadas.

É possível documentar erros utilizando JSDoc (@throws)
ou representar resultados com Result Types e Union Types.
*/

// Exemplo de JSDoc:

/**
 * Realiza um saque na conta.
 * @throws {AplicacaoError} Caso o valor seja inválido
 * ou não exista saldo suficiente.
 */

// Exemplo de Result Type:

type Resultado =
    | { sucesso: true; saldo: number }
    | { sucesso: false; erro: string };

function sacarComResultado(
    saldo: number,
    valor: number
): Resultado {

    if (valor <= 0 || valor > saldo) {
        return {
            sucesso: false,
            erro: "Valor inválido ou saldo insuficiente."
        };
    }

    return {
        sucesso: true,
        saldo: saldo - valor
    };
}


// ======================================================
// QUESTÃO 9 — MÚLTIPLAS EXCEÇÕES E FINALLY
// ======================================================

class TipoExcecao1Error extends Error {
    constructor() {
        super("Ocorreu o erro do tipo 1.");
        this.name = "TipoExcecao1Error";
    }
}

class TipoExcecao2Error extends Error {
    constructor() {
        super("Ocorreu o erro do tipo 2.");
        this.name = "TipoExcecao2Error";
    }
}

function testarExcecoes(): void {
    try {
        throw new TipoExcecao1Error();

    } catch (ex: unknown) {

        if (ex instanceof TipoExcecao1Error) {
            console.log("Erro do tipo 1 identificado.");

        } else if (ex instanceof TipoExcecao2Error) {
            console.log("Erro do tipo 2 identificado.");

        } else {
            throw ex;
        }

    } finally {
        console.log("Bloco finally executado.");
    }
}


// ======================================================
// QUESTÃO 10 — ORDEM DE VERIFICAÇÃO NA HERANÇA
// ======================================================

/*
Quando TipoExcecao2Error herda de TipoExcecao1Error,
uma instância da classe filha também será identificada
como uma instância da classe pai.

Por isso, devemos testar primeiro a classe mais específica.
*/

class ExcecaoPaiError extends Error { }

class ExcecaoFilhaError extends ExcecaoPaiError { }

function testarHerancaExcecoes(): void {
    try {
        throw new ExcecaoFilhaError("Erro da classe filha");

    } catch (ex: unknown) {

        if (ex instanceof ExcecaoFilhaError) {
            console.log("Exceção filha identificada.");

        } else if (ex instanceof ExcecaoPaiError) {
            console.log("Exceção pai identificada.");

        } else {
            throw ex;
        }
    }
}


// ======================================================
// QUESTÃO 11 — TRY/CATCH ANINHADO
// ======================================================

let saida = "";

try {
    throw new Error("Erro externo");

} catch (e: unknown) {

    try {
        throw new Error("Erro interno");

    } catch (e2: unknown) {
        saida += "A";
    }

    saida += "B";
}

saida += "C";

console.log("Saída da questão 11:", saida);

// Resultado esperado: ABC


// ======================================================
// QUESTÃO 12 — TRATAMENTO DE ERROS
// ======================================================

/*
1. Ignorar erros pode esconder problemas.
   Retornar -1, false ou null exige verificações repetitivas.
   Usar console.log nas classes de negócio mistura regras
   do sistema com a apresentação de mensagens.

2. Exceções separam a lógica de negócio da interface.
   A classe lança o erro e outra parte do programa decide
   como apresentar ou registrar a falha.

3. Muitos if/else desaparecem porque o método responsável
   pela operação lança uma exceção quando algo dá errado.
*/

// Exemplo:

function consultarContaExemplo(
    contas: Conta[],
    numero: string
): Conta {

    const conta = contas.find(c => c.numero === numero);

    if (!conta) {
        throw new AplicacaoError("Conta não encontrada.");
    }

    return conta;
}

function realizarSaqueExemplo(
    contas: Conta[],
    numero: string,
    valor: number
): void {

    const conta = consultarContaExemplo(contas, numero);
    conta.sacar(valor);
}


// ======================================================
// ATIVIDADE EXTRA — CLASSE HORARIO
// ======================================================

class Horario {
    public hora: number = 0;
    public min: number = 0;
    public dia: string;

    constructor(hora: number, min: number, dia: string) {
        this.dia = dia;
        this.setHora(hora);
        this.setMin(min);
    }

    public setHora(hora: number): void {
        if (hora >= 0 && hora <= 23) {
            this.hora = hora;
        } else {
            throw new Error(`Hora inválida: ${hora}`);
        }
    }

    public setMin(min: number): void {
        if (min >= 0 && min <= 59) {
            this.min = min;
        } else {
            throw new Error(`Minuto inválido: ${min}`);
        }
    }
}


// ======================================================
// ATIVIDADE EXTRA — CLASSE MONITOR
// ======================================================

class Monitor {
    private localAtendimento: string;
    private horarioAtendimento: Horario;

    constructor(
        localAtendimento: string,
        dia: string,
        hora: number,
        min: number
    ) {
        this.localAtendimento = localAtendimento;
        this.horarioAtendimento = new Horario(hora, min, dia);
    }

    public getHorarioAtendimento(): string {
        return `${this.horarioAtendimento.dia}: ${this.horarioAtendimento.hora
            }:${this.horarioAtendimento.min
            }`;
    }

    public setHorarioAtendimento(hora: number, min: number): void {
        this.horarioAtendimento.setHora(hora);
        this.horarioAtendimento.setMin(min);
    }
}


// ======================================================
// ATIVIDADE EXTRA — QUESTÃO 1
// TESTE DE HORA INVÁLIDA
// ======================================================

/*
Ao executar setHora(35), será lançada uma exceção,
pois o intervalo permitido é de 0 até 23.
*/

// Exemplo de execução:

const horarioTeste = new Horario(8, 40, "Quarta");

try {
    horarioTeste.setHora(35);

} catch (erro: unknown) {

    if (erro instanceof Error) {
        console.log("Erro na questão extra 1:", erro.message);
    }
}


// ======================================================
// ATIVIDADE EXTRA — QUESTÃO 2
// TRATAMENTO COM TRY/CATCH
// ======================================================

const poo = new Monitor("Lab Info", "Quarta", 8, 40);

try {
    poo.setHorarioAtendimento(25, 65);

    console.log(
        "HORÁRIO DE ATENDIMENTO: " +
        poo.getHorarioAtendimento()
    );

} catch (erro: unknown) {

    if (erro instanceof Error) {
        console.log("Não foi possível atualizar o horário.");
        console.log("Motivo: " + erro.message);
    }

}

// O programa continua executando após o catch.

console.log(
    "HORÁRIO ATUAL: " + poo.getHorarioAtendimento()
);


// ======================================================
// FIM DA ATIVIDADE
// ======================================================
