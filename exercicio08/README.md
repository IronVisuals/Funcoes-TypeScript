# Exercício 08 – Função Par ou Ímpar 🔢⚖️

Este exercício tem como objetivo mostrar como criar uma função em **TypeScript** que recebe um **número** e identifica se ele é **par** ou **ímpar**, retornando uma mensagem correspondente.

---

## Explicação do Código

```typescript
/**
 * Exercício 08 – Função par ou ímpar
 * Criar uma função que receba um número e diga se é par ou ímpar.
 */

// Definimos a função chamada "parOuImpar", que recebe um parâmetro "a".
// Esse parâmetro é do tipo "number".
// O tipo de retorno da função é "string", pois ela devolve um texto ("Par" ou "Impar").
function parOuImpar(a: number): string {
  // Verificamos se o número é divisível por 2 usando o operador de módulo (%).
  // Se o resto da divisão de "a" por 2 for igual a 0, significa que o número é par.
  if (a % 2 === 0) {
    return "Par"; // Caso seja par, a função retorna a string "Par".
  } else {
    // Caso contrário, o número é ímpar.
    return "Impar";
  }
}

// Aqui usamos "console.log" para exibir o resultado da função no terminal.
// Passamos o valor 10 como argumento para "parOuImpar".
// Como 10 dividido por 2 não tem resto, o retorno será "Par".
console.log(`10 é: ${parOuImpar(10)}`);
```

---

## Passo a Passo

1. **Definição da Função**

   * `function parOuImpar(a: number): string { ... }`
     Criamos a função `parOuImpar`, que recebe **um número** como parâmetro (`a`) e retorna uma **string**.

2. **Uso do Operador Módulo `%`**

   * `a % 2 === 0`
     O operador **módulo** retorna o **resto da divisão**.
   * Se o resto for **0**, o número é **par**.
   * Caso contrário, o número é **ímpar**.

3. **Retorno da Função**

   * `return "Par";` → Se o número for par.
   * `return "Impar";` → Se o número for ímpar.

4. **Exibindo o Resultado**

   * `console.log(\`10 é: \${parOuImpar(10)}\`);\`
     O console exibirá:

   ```
   10 é: Par
   ```

---

## Resumo ✅

Neste exercício aprendemos:

* Como criar uma função que **verifica se um número é par ou ímpar**.
* Como utilizar o operador **módulo (%)** para checar o resto da divisão.
* Como retornar diferentes resultados de acordo com uma **condição (`if/else`)**.

Esse exercício é útil para praticar **estruturas condicionais** e o uso do operador **módulo** em TypeScript. 🚀
