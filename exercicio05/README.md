# Exercício 05 – Função de Multiplicação ✖️💡

Este exercício tem como objetivo mostrar como criar uma função em **TypeScript** que recebe **dois números como parâmetros** e retorna o resultado da **multiplicação** entre eles.

---

## Explicação do Código

```typescript
/**
 * Exercício 05 – Função de multiplicação
 * Criar uma função que receba dois números e retorne a multiplicação.
 */

// Definimos a função chamada "multiplicacao", que recebe dois parâmetros: "a" e "b".
// Ambos são do tipo "number".
// O tipo de retorno também é "number", pois o resultado da multiplicação é numérico.
function multiplicacao(a: number, b: number): number {
  // A função retorna o produto entre "a" e "b".
  // Exemplo: se a = 10 e b = 5, o resultado será 50.
  return a * b;
}

// Aqui usamos "console.log" para mostrar o resultado no terminal.
// Chamamos "multiplicacao(10, 5)", que retorna 50.
console.log(`Resultado: ${multiplicacao(10, 5)}`);
```

---

## Passo a Passo

1. **Definição da Função**

   * `function multiplicacao(a: number, b: number): number { ... }`
     Criamos a função `multiplicacao`, que recebe dois valores (`a` e `b`) do tipo `number` e retorna também um **number**.

2. **Operação de Multiplicação**

   * `return a * b;`
     A função realiza a multiplicação entre os parâmetros e **devolve o resultado** para quem a chamou.

3. **Exibindo o Resultado**

   * `console.log(\`Resultado: \${multiplicacao(10, 5)}\`);` 
     Ao chamar a função com os valores`10`e`5\`, o resultado da multiplicação será **50**, que é exibido no console:

   ```
   Resultado: 50
   ```

---

## Resumo ✅

Neste exercício aprendemos:

* Como **criar funções com múltiplos parâmetros** em TypeScript.
* Como realizar a operação de **multiplicação** dentro de uma função.
* Como **exibir o valor retornado** utilizando `console.log` e **template strings**.

Esse exemplo reforça o uso de funções para cálculos matemáticos e como elas tornam o código mais organizado e reutilizável. 🚀
