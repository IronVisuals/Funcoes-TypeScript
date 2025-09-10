# Exercício 11 – Função Fatorial 🧮✨

Este exercício tem como objetivo mostrar como criar uma função em **TypeScript** que calcula o **fatorial** de um número. O fatorial de um número `n` é o produto de todos os inteiros de `n` até `1`.
Exemplo:

```
5! = 5 × 4 × 3 × 2 × 1 = 120
```

---

## Explicação do Código

```typescript
/**
 * Exercício 11 – Função fatorial
 * Criar uma função que calcule o fatorial de um número.
 * Ex: 5! = 5*4*3*2*1 = 120
 */

// Definimos a função chamada "fatorial", que recebe um parâmetro "a".
// Esse parâmetro é do tipo "number".
// O tipo de retorno é "number", pois o fatorial é sempre um número.
function fatorial(a: number): number {
  // Criamos a variável "resultado" iniciando em 1,
  // já que na multiplicação o elemento neutro é o 1.
  let resultado = 1;

  // Usamos um laço "for" que começa em "a" e vai até 2, diminuindo 1 a cada passo.
  // Exemplo: se a = 5, o loop fará: 5, 4, 3, 2.
  for (let i = a; i > 1; i--) {
    // Multiplicamos o valor atual de "resultado" por "i" a cada iteração.
    resultado *= i;
  }

  // Após o loop, "resultado" terá o valor do fatorial de "a".
  return resultado;
}

// Aqui chamamos a função "fatorial" passando o valor 5 como argumento.
// O resultado será 120, que será exibido no console.
console.log(`Fatorial de 5 = ${fatorial(5)}`);
```

---

## Passo a Passo

1. **Definição da Função**

   * `function fatorial(a: number): number { ... }`
     Criamos a função `fatorial` que recebe **um número** (`a`) e retorna outro número.

2. **Inicialização da Variável**

   * `let resultado = 1;`
     O fatorial é uma multiplicação de números inteiros, e **1 é o valor inicial** porque é o elemento neutro da multiplicação.

3. **Estrutura de Repetição**

   * `for (let i = a; i > 1; i--) { ... }`
     O loop começa no valor de `a` e vai diminuindo até `2`.
   * Em cada passo, multiplicamos o valor de `resultado` por `i`.

4. **Retorno da Função**

   * `return resultado;`
     Depois que o loop termina, `resultado` terá o valor final do fatorial.

5. **Exibindo o Resultado**

   * `console.log(\`Fatorial de 5 = \${fatorial(5)}\`);` 
     Como passamos`5`, o cálculo será: `5 × 4 × 3 × 2 × 1 = 120\`.
     O console exibirá:

   ```
   Fatorial de 5 = 120
   ```

---

## Resumo ✅

Neste exercício aprendemos:

* Como criar uma função que calcula o **fatorial** de um número.
* Como usar um **laço `for` decrescente** para multiplicar valores sucessivamente.
* A importância do **valor inicial 1** para a multiplicação acumulada.

Esse exercício é útil para treinar **estruturas de repetição** e **cálculos matemáticos mais avançados** em TypeScript. 🚀
