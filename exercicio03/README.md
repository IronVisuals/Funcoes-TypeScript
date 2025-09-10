# Exercício 03 – Função com Retorno ➕🔢

Este exercício tem como objetivo mostrar como criar uma função em **TypeScript** que recebe **dois parâmetros numéricos** e **retorna um valor** (a soma desses números). Diferente do exercício anterior, aqui a função não apenas executa uma ação, mas também devolve um resultado.

---

## Explicação do Código

```typescript
/**
 * Exercício 03 – Função com retorno
 * Criar uma função que receba dois números e retorne a soma.
 */

// Definimos a função chamada "somar", que recebe dois parâmetros: "a" e "b".
// Ambos são do tipo "number".
// O tipo de retorno da função também é "number", indicando que ela vai devolver um número.
function somar(a: number, b: number): number {
  // A palavra-chave "return" devolve o resultado da soma de "a" e "b".
  return a + b;
}

// Aqui usamos "console.log" para exibir no terminal o resultado da função.
// Chamamos "somar(10, 5)", então "a = 10" e "b = 5". O retorno será 15.
console.log(`Resultado: ${somar(10, 5)}`)
```

---

## Passo a Passo

1. **Definição da Função**

   * `function somar(a: number, b: number): number { ... }`
     Criamos a função `somar` que recebe **dois parâmetros numéricos** (`a` e `b`) e retorna um valor também do tipo `number`.

2. **Retorno da Soma**

   * `return a + b;`
     A função calcula a soma dos dois parâmetros e devolve esse valor para quem chamou a função.

3. **Exibindo o Resultado**

   * `console.log(\`Resultado: \${somar(10, 5)}\`);` 
     Aqui chamamos a função passando os valores`10`e`5\`. O retorno da soma (15) é inserido dentro da string com **template string** e exibido no console:

   ```
   Resultado: 15
   ```

---

## Resumo ✅

Neste exercício aprendemos:

* Como criar uma função que **recebe parâmetros** e **retorna um valor**.
* O uso da palavra-chave **`return`** para devolver o resultado.
* Como utilizar o **console.log** junto com **template strings** para exibir o valor retornado.

Esse exemplo mostra como funções podem **processar dados e retornar informações**, sendo muito úteis para cálculos e reutilização de código. 🚀
