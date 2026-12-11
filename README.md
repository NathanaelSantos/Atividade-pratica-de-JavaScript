# Atividade prática de JavaScript — 10 exercícios

Use `console.log()` para exibir os resultados. Comece com os valores indicados e depois teste seu código com outros valores. Nos exercícios com condições, teste tanto o caso em que a condição é verdadeira quanto o caso em que é falsa.

### 1. Cadastro de aluno

Crie quatro variáveis para guardar o nome de um aluno, a idade, se ele está matriculado e o endereço. Como o endereço ainda não foi informado, use `null`. Exiba os quatro valores no console e use `typeof` para mostrar o tipo do nome, da idade e da situação da matrícula.

| Entrada | Saída esperada |
|---|---|
| `nome = "Ana"`, `idade = 16`, `matriculado = true`, `endereco = null` | `Ana`, `16`, `true`, `null`<br>Tipos: `string`, `number`, `boolean` |

### 2. Estoque da cantina

A cantina começou o dia com **30 sucos**. Durante o intervalo, vendeu **8** e depois recebeu mais **12**. Declare a quantidade com `let`, atualize a mesma variável a cada movimentação e mostre o estoque inicial, o estoque após a venda e o estoque final.

| Entrada | Saída esperada |
|---|---|
| Estoque inicial: `30`<br>Venda: `8`<br>Recebimento: `12` | Estoque inicial: `30`<br>Após a venda: `22`<br>Estoque final: `34` |

### 3. Compra de material escolar

Uma turma comprou **4 cadernos de R$ 12** e **3 canetas de R$ 2**. Os alunos usaram um desconto de **R$ 4** sobre o total e vão dividir o valor restante entre **2 pessoas**. Calcule e exiba o total antes do desconto, o valor final e quanto cada pessoa vai pagar.

| Entrada | Saída esperada |
|---|---|
| `4` cadernos de `R$ 12`<br>`3` canetas de `R$ 2`<br>Desconto: `R$ 4`<br>Divisão: `2` pessoas | Total antes do desconto: `R$ 54`<br>Valor final: `R$ 50`<br>Cada pessoa paga: `R$ 25` |

### 4. Comparações com a idade

Crie uma variável `idade` com o valor `18`. Exiba no console o resultado de cada comparação.

- A idade é maior ou igual a 18?
- A idade é exatamente igual a 18?
- A idade é diferente de 20?

Depois, altere a idade para `20` e observe quais resultados mudaram.

| Entrada | Saída esperada |
|---|---|
| `idade = 18` | Maior ou igual a 18: `true`<br>Exatamente igual a 18: `true`<br>Diferente de 20: `true` |
| `idade = 20` | Maior ou igual a 18: `true`<br>Exatamente igual a 18: `false`<br>Diferente de 20: `false` |

### 5. Resultado da avaliação

Uma escola considera aprovado o aluno que tira nota **maior ou igual a 7**. Declare uma variável `nota` e use `if` e `else` para exibir `Aluno aprovado` ou `Aluno em recuperação`. Teste com as notas `6.9`, `7` e `8`.

| Entrada (`nota`) | Saída esperada |
|---:|---|
| `6.9` | `Aluno em recuperação` |
| `7` | `Aluno aprovado` |
| `8` | `Aluno aprovado` |

### 6. Frete grátis

Uma loja oferece frete grátis quando o valor da compra é de **R$ 100 ou mais**. Para compras abaixo desse valor, o frete custa **R$ 15**. Use `if` e `else` para definir o frete e exiba quanto o cliente vai pagar no total. Teste com compras de **R$ 99** e **R$ 100**.

| Entrada (valor da compra) | Saída esperada |
|---:|---|
| `R$ 99` | Frete: `R$ 15`<br>Total: `R$ 114` |
| `R$ 100` | Frete: `R$ 0`<br>Total: `R$ 100` |

### 7. Inscrição em uma oficina

Para participar de uma oficina, a pessoa precisa ter **pelo menos 16 anos** **e** estar matriculada na escola. Crie uma variável numérica para a idade e uma variável booleana para a matrícula. Use `&&` para exibir `Inscrição permitida` ou `Inscrição recusada`.

Teste com uma pessoa de 16 anos matriculada, uma de 16 anos sem matrícula e uma de 15 anos matriculada.

| Entrada | Saída esperada |
|---|---|
| Idade: `16`<br>Matriculada: `true` | `Inscrição permitida` |
| Idade: `16`<br>Matriculada: `false` | `Inscrição recusada` |
| Idade: `15`<br>Matriculada: `true` | `Inscrição recusada` |

### 8. Desconto no cinema

O cinema oferece desconto para quem tem **12 anos ou menos** **ou** **60 anos ou mais**. Use `||` e exiba `Ingresso com desconto` ou `Ingresso com preço normal`. Teste com as idades `12`, `13`, `59` e `60`.

| Entrada (idade) | Saída esperada |
|---:|---|
| `12` | `Ingresso com desconto` |
| `13` | `Ingresso com preço normal` |
| `59` | `Ingresso com preço normal` |
| `60` | `Ingresso com desconto` |

### 9. Faixa de notas

Uma professora quer saber se a nota de um aluno está no intervalo de **5 a 9, incluindo os dois valores**. Use `&&` para exibir `Nota dentro da faixa` ou `Nota fora da faixa`. Teste com `4.9`, `5`, `9` e `9.1`.

| Entrada (nota) | Saída esperada |
|---:|---|
| `4.9` | `Nota fora da faixa` |
| `5` | `Nota dentro da faixa` |
| `9` | `Nota dentro da faixa` |
| `9.1` | `Nota fora da faixa` |

### 10. Horário da biblioteca

Crie uma variável `hora` com um valor inteiro de `0` a `23`. A biblioteca abre às **8h** e fecha às **17h**. Isso significa que às 8h ela está aberta e às 17h já está fechada.

Use `||` para verificar se a hora está fora do horário de funcionamento e mostre `Biblioteca fechada` ou `Biblioteca aberta` com `console.log()`.

#### Exemplos de entrada e saída

| Entrada (`hora`) | Saída esperada |
|---:|---|
| `7` | `Biblioteca fechada` |
| `8` | `Biblioteca aberta` |
| `16` | `Biblioteca aberta` |
| `17` | `Biblioteca fechada` |
