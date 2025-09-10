# Exercício 13 – Conversão Celsius → Fahrenheit 🌡️🔥❄️

Este exercício tem como objetivo mostrar como criar uma função em **TypeScript** que recebe uma temperatura em **graus Celsius** e retorna o valor convertido para **Fahrenheit**, utilizando a fórmula matemática:

$$
F = C \times 1.8 + 32
$$

---

## Explicação do Código

```typescript
/**
 * Exercício 13 – Conversão Celsius → Fahrenheit
 * F = C * 1.8 + 32
 */

// Definimos a função chamada "CelsiusFahrenheit", que recebe um parâmetro "TempC".
// Esse parâmetro representa a temperatura em graus Celsius e é do tipo "number".
// O tipo de retorno da função também é "number", pois a conversão gera um valor numérico.
function CelsiusFahrenheit(TempC: number): number {
  // Aplicamos a fórmula da conversão:
  // Fahrenheit = Celsius * 1.8 + 32
  return TempC * 1.8 + 32;
}

// Aqui usamos "console.log" para exibir o resultado no terminal.
// Chamamos a função passando "25" como valor em graus Celsius.
// O cálculo será: 25 * 1.8 + 32 = 77.
console.log(`A temperatura em Fahrenheit é: ${CelsiusFahrenheit(25)} Fº`);
```

---

## Passo a Passo

1. **Definição da Função**

   * `function CelsiusFahrenheit(TempC: number): number { ... }`
     Criamos a função `CelsiusFahrenheit`, que recebe um número (`TempC`) representando a temperatura em graus Celsius e retorna o valor convertido em Fahrenheit.

2. **Aplicando a Fórmula**

   * `TempC * 1.8 + 32`
     Multiplicamos a temperatura em Celsius por **1.8** e somamos **32** para obter o valor equivalente em Fahrenheit.

3. **Retorno da Função**

   * A função retorna o resultado do cálculo, que é a temperatura convertida.

4. **Exibindo o Resultado**

   * `console.log(\`A temperatura em Fahrenheit é: \${CelsiusFahrenheit(25)} Fº\`);` 
     Como`TempC = 25\`, o cálculo será:

   ```
   25 * 1.8 + 32 = 77
   ```

   O console exibirá:

   ```
   A temperatura em Fahrenheit é: 77 Fº
   ```

---

## Resumo ✅

Neste exercício aprendemos:

* Como criar uma função que realiza **conversão de unidades de temperatura**.
* Como aplicar a fórmula **Celsius → Fahrenheit (F = C × 1.8 + 32)** em TypeScript.
* Como exibir o resultado formatado no **console** usando **template strings**.

Esse exercício mostra como aplicar **fórmulas matemáticas** em funções para resolver problemas práticos do dia a dia. 🚀
