# Exercício 12 – Função Juros Simples 💰📈

Este exercício tem como objetivo mostrar como criar uma função em **TypeScript** que calcula o **valor final** de um investimento utilizando a fórmula do **Juros Simples**.

A fórmula do **juros simples** é:

$$
\text{Valor Final} = \text{Capital} + (\text{Capital} \times \text{Taxa} \times \text{Tempo})
$$

---

## Explicação do Código

```typescript
/**
 * Exercício 12 – Função juros simples
 * Valor Final = Capital + (Capital * Taxa * Tempo)
 */

// Definimos a função chamada "juros", que recebe três parâmetros:
// "capital" → valor inicial investido (number)
// "taxa"    → taxa de juros (number)
// "tempo"   → período de tempo em que o capital ficará investido (number)
// O retorno será um número, que representa o valor final.
function juros(capital: number, taxa: number, tempo: number): number {
  // Calculamos apenas a parte dos juros: (capital * taxa * tempo).
  // Obs: neste caso a função está retornando apenas os JUROS, e não o valor final.
  return (capital * taxa * tempo)
}

// Chamamos a função passando os valores:
// capital = 5000, taxa = 2, tempo = 12.
// O cálculo será: 5000 * 2 * 12 = 120000.
console.log(`Valor Final do Juros Simples: ${juros(5000, 2, 12)}`);
```

---

## Passo a Passo

1. **Definição da Função**

   * `function juros(capital: number, taxa: number, tempo: number): number { ... }`
     Criamos a função `juros`, que recebe três valores numéricos: **capital inicial**, **taxa de juros** e **tempo**.

2. **Cálculo dos Juros**

   * `capital * taxa * tempo`
     Essa expressão calcula o valor dos **juros simples**.

3. **Retorno da Função**

   * `return (capital * taxa * tempo)`
     Aqui, a função retorna **apenas o valor dos juros**.
     Para obter o **valor final** (capital + juros), precisaríamos ajustar a fórmula.

4. **Exibindo o Resultado**

   * `console.log(\`Valor Final do Juros Simples: \${juros(5000, 2, 12)}\`);\`
     O cálculo será:

   ```
   5000 * 2 * 12 = 120000
   ```

   O console exibirá:

   ```
   Valor Final do Juros Simples: 120000
   ```

---

## Resumo ✅

Neste exercício aprendemos:

* Como criar uma função que calcula **juros simples**.
* Como utilizar múltiplos parâmetros em uma função (`capital`, `taxa`, `tempo`).
* Como aplicar a fórmula de **juros simples** em TypeScript.

⚠️ Observação: atualmente a função retorna **apenas os juros**. Se quisermos o **valor final**, basta somar o capital inicial ao resultado:

```typescript
return capital + (capital * taxa * tempo);
```

Esse exercício é muito útil para entender **aplicações matemáticas no mundo financeiro** usando TypeScript. 🚀
