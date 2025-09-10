# Exercício 04 – Função de Subtração ➖📉

Este exercício tem como objetivo mostrar como criar uma função em **TypeScript** que recebe **dois parâmetros numéricos** e retorna o resultado da **subtração** entre eles.

---

## Explicação do Código

```typescript
/**
 * Exercício 04 – Função de subtração
 * Criar uma função que receba dois números e retorne a subtração.
 */

// Definimos a função chamada "subtrair", que recebe dois parâmetros: "a" e "b".
// Ambos são do tipo "number".
// O tipo de retorno também é "number", pois a subtração entre dois números resulta em um número.
function subtrair(a: number, b: number): number {
  // A função retorna a diferença entre "a" e "b".
  // Exemplo: se a = 10 e b = 5, o retorno será 5.
  return a - b;
}

// Aqui usamos "console.log" para exibir o resultado da função no terminal.
// Chamamos "subtrair(10, 5)", que retorna 5, e esse valor é mostrado na tela.
console.log(`Resultado: ${subtrair (10, 5)}`);
```

---

## Passo a Passo

1. **Definição da Função**

   * `function subtrair(a: number, b: number): number { ... }`
     Criamos a função `subtrair`, que recebe **dois parâmetros** (`a` e `b`) do tipo `number`. O retorno também será um **number**.

2. **Operação de Subtração**

   * `return a - b;`
     A função realiza a operação de subtração entre os dois parâmetros e **devolve o resultado** para quem chamou a função.

3. **Exibindo o Resultado**

   * `console.log(\`Resultado: \${subtrair(10, 5)}\`);` 
     Aqui chamamos a função passando os valores`10`e`5\`. O retorno da subtração é **5**, e o console exibirá:

   ```
   Resultado: 5
   ```

---

## Resumo ✅

Neste exercício aprendemos:

* Como **criar uma função com parâmetros** em TypeScript.
* Como realizar a operação de **subtração entre dois números**.
* Como usar `console.log` junto com **template strings** para exibir o resultado no console.

Esse exemplo mostra como funções podem ser usadas para realizar diferentes **operações matemáticas básicas** em TypeScript. 🚀
