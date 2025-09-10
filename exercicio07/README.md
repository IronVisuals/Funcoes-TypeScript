# Exercício 07 – Função Dobro ✨✖️2

Este exercício tem como objetivo mostrar como criar uma função em **TypeScript** que recebe **um número** como parâmetro e retorna o seu **dobro**.

---

## Explicação do Código

```typescript
/**
 * Exercício 07 – Função dobro
 * Criar uma função que receba um número e retorne o dobro dele.
 */

// Definimos a função chamada "dobro", que recebe um parâmetro "a".
// O parâmetro "a" é do tipo "number".
// O tipo de retorno também é "number", já que o resultado será um número.
function dobro(a: number): number {
  // A função retorna o valor de "a" multiplicado por 2.
  return a * 2;
}

// Aqui usamos "console.log" para exibir o resultado no terminal.
// Chamamos a função passando o valor 12 como argumento.
// O retorno será 24, e o console mostrará: "Resultado: 24".
console.log(`Resultado: ${dobro(12)}`);
```

---

## Passo a Passo

1. **Definição da Função**

   * `function dobro(a: number): number { ... }`
     Criamos a função `dobro`, que recebe apenas **um número** (`a`) como parâmetro e retorna outro número.

2. **Cálculo do Dobro**

   * `return a * 2;`
     A função pega o valor do parâmetro e multiplica por `2`, devolvendo o resultado.

3. **Exibindo o Resultado**

   * `console.log(\`Resultado: \${dobro(12)}\`);` 
     Ao chamar a função com o valor`12`, o resultado será `24\`. O console exibirá:

   ```
   Resultado: 24
   ```

---

## Resumo ✅

Neste exercício aprendemos:

* Como criar uma função que recebe **um único parâmetro numérico**.
* Como realizar a operação de **multiplicação simples** para calcular o dobro de um valor.
* Como **exibir o valor retornado** pela função no console usando **template strings**.

Esse exemplo reforça o conceito de funções que recebem um valor, processam e retornam um novo resultado. 🚀
