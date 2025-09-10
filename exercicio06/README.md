# Exercício 06 – Função de Divisão ➗⚠️

Este exercício tem como objetivo mostrar como criar uma função em **TypeScript** que recebe **dois números** como parâmetros e retorna o resultado da **divisão** entre eles. Além disso, o código trata a situação especial de **divisão por zero**, que é uma operação inválida na matemática.

---

## Explicação do Código

```typescript
/**
 * Exercício 06 – Função de divisão
 * Criar uma função que receba dois números e retorne a divisão.
 */

// Definimos a função chamada "divisao", que recebe dois parâmetros: "a" e "b".
// Ambos são do tipo "number".
// O tipo de retorno também é "number", pois o resultado da divisão é numérico.
function divisao(a: number, b: number): number {
  // Primeiro, verificamos se o divisor "b" é igual a zero.
  if (b === 0) {
    // Caso seja zero, exibimos uma mensagem de erro no console.
    console.log("Erro, divisão por 0");
    // Retornamos "NaN" (Not a Number), indicando que a divisão não é válida.
    return NaN;
  }
  // Se o divisor não for zero, a função retorna o resultado da divisão "a / b".
  return a / b;
}

// Aqui usamos "console.log" para exibir o resultado no terminal.
// Chamamos "divisao(10, 0)". Como o divisor é zero, a função mostra a mensagem de erro
// e retorna "NaN", que será exibido como resultado.
console.log(`Resultado: ${divisao(10, 0)}`);
```

---

## Passo a Passo

1. **Definição da Função**

   * `function divisao(a: number, b: number): number { ... }`
     Criamos a função `divisao`, que recebe dois parâmetros (`a` e `b`) do tipo `number` e retorna também um **number**.

2. **Tratamento da Divisão por Zero**

   * `if (b === 0) { ... }`
     Antes de realizar a divisão, verificamos se o divisor (`b`) é igual a zero.
   * Caso seja **zero**, exibimos a mensagem **"Erro, divisão por 0"** e retornamos `NaN` (Not a Number).

3. **Retorno da Divisão**

   * `return a / b;`
     Se o divisor não for zero, a função retorna o resultado da divisão normalmente.

4. **Exibindo o Resultado**

   * `console.log(\`Resultado: \${divisao(10, 0)}\`);` 
     Como passamos`10`e`0`, a condição `if (b === 0)\` será **verdadeira**, logo o console exibirá:

   ```
   Erro, divisão por 0
   Resultado: NaN
   ```

---

## Resumo ✅

Neste exercício aprendemos:

* Como criar uma função que realiza a **divisão entre dois números**.
* Como utilizar uma **condição `if`** para evitar a divisão por zero.
* O uso do valor especial **`NaN` (Not a Number)** para indicar que a operação não foi válida.

Esse exemplo mostra como implementar **validações dentro de funções** para evitar erros comuns, como a divisão por zero. 🚀
