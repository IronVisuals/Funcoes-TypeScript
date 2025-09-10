# Exercício 14 – Função Calculadora 🧮➕➖✖️➗

Este exercício tem como objetivo criar uma função em **TypeScript** que simula uma **calculadora simples**, capaz de realizar as quatro operações básicas: **soma (+)**, **subtração (-)**, **multiplicação (\*)** e **divisão (/)**. A função recebe **dois números** e um **operador** como parâmetro e retorna o resultado da operação.

---

## Explicação do Código

```typescript
/**
 * Exercício 14 – Função calculadora
 * Criar uma função que recebe dois números e um operador (+, -, *, /).
 */

// Definimos a função "calculadora", que recebe:
// - "a": primeiro número (number)
// - "b": segundo número (number)
// - "operador": um símbolo de operação matemática (+, -, *, /) (string)
function calculadora(a: number, b: number, operador: string): number {
  // Verificamos qual operador foi passado e executamos a operação correspondente.

  if (operador === "+") {
    // Se o operador for "+", retornamos a soma.
    return a + b;

  } else if (operador === "-") {
    // Se o operador for "-", retornamos a subtração.
    return a - b;

  } else if (operador === "*") {
    // Se o operador for "*", retornamos a multiplicação.
    return a * b;

  } else if (operador === "/") {
    // Se o operador for "/", verificamos se o divisor "b" é diferente de zero.
    if (b === 0) {
      // Caso seja zero, exibimos uma mensagem de erro e retornamos "NaN".
      console.log("Divisão por 0, invalida");
      return NaN;
    } else {
      // Caso contrário, retornamos a divisão normalmente.
      return a / b;
    }

  } else {
    // Caso o operador não seja nenhum dos esperados, exibimos uma mensagem de erro.
    console.log("Operador Inválido, tente novamente!");
    return NaN;
  }
}

// Chamamos a função passando:
// a = 50, b = 25, operador = "+".
// A função irá retornar 75, que será exibido no console.
console.log(`Resultado: ${calculadora(50, 25, "+")}`);
```

---

## Passo a Passo

1. **Definição da Função**

   * `function calculadora(a: number, b: number, operador: string): number { ... }`
     A função `calculadora` recebe dois números (`a` e `b`) e um **operador matemático** (`+`, `-`, `*`, `/`).

2. **Verificação do Operador**

   * Se o operador for `"+"` → soma os dois números.
   * Se for `"-"` → subtrai o segundo número do primeiro.
   * Se for `"*"` → multiplica os dois números.
   * Se for `"/"` → verifica se `b` é diferente de zero antes de dividir.

3. **Tratamento de Erros**

   * Se `b === 0` na divisão → exibe **"Divisão por 0, inválida"** e retorna `NaN`.
   * Se o operador for inválido (qualquer outro símbolo) → exibe **"Operador Inválido, tente novamente!"** e retorna `NaN`.

4. **Exibindo o Resultado**

   * `console.log(\`Resultado: \${calculadora(50, 25, "+")}\`);` 
     Como passamos`50`, `25`e`"+"`, a função calcula `50 + 25 = 75\`.
     O console exibirá:

   ```
   Resultado: 75
   ```

---

## Resumo ✅

Neste exercício aprendemos:

* Como criar uma função que recebe **dois números** e um **operador matemático**.
* Como usar **condições (`if/else if/else`)** para escolher a operação correta.
* Como **tratar erros** de entrada, como divisão por zero ou operador inválido.

Esse exercício é uma ótima forma de treinar **funções com múltiplos parâmetros** e **controle de fluxo** em TypeScript, simulando o funcionamento de uma calculadora básica. 🚀
