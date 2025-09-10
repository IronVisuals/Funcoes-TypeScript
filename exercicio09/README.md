# Exercício 09 – Função Média de Notas 📘✏️

Este exercício tem como objetivo mostrar como criar uma função em **TypeScript** que recebe **três notas** como parâmetros, calcula a **média aritmética** e retorna o valor. Além disso, o código verifica se o aluno foi **aprovado** ou **reprovado** com base nessa média.

---

## Explicação do Código

```typescript
/**
 * Exercício 09 – Função média de notas
 * Criar uma função que receba 3 notas e retorne a média.
 */

// Definimos a função chamada "media", que recebe três parâmetros: "a", "b" e "c".
// Todos são do tipo "number".
// O tipo de retorno é "number", já que a média será um número.
function media(a: number, b: number, c: number): number {
  // A função retorna a média aritmética: soma das três notas dividida por 3.
  return (a + b + c) / 3;
}

// Chamamos a função "media" passando as notas 10, 4 e 7.
// O resultado dessa média será armazenado na variável "resultado".
const resultado = media(10, 4, 7);

// Aqui verificamos se a média é maior ou igual a 6.
// Se for, exibimos "Aprovado!" no console.
if (resultado >= 6) {
  console.log("Aprovado!");
} else {
  // Caso contrário, exibimos "Reprovado!".
  console.log("Reprovado!");
}

// Por fim, mostramos a média calculada no console.
// Usamos "toFixed(2)" para limitar o número de casas decimais a 2.
console.log(`Sua média é: ${media(10, 4, 7).toFixed(2)}`);
```

---

## Passo a Passo

1. **Definição da Função**

   * `function media(a: number, b: number, c: number): number { ... }`
     Criamos a função `media`, que recebe **três parâmetros numéricos** (`a`, `b`, `c`) e retorna a média aritmética deles.

2. **Cálculo da Média**

   * `(a + b + c) / 3`
     A soma das três notas é dividida por 3, resultando na média.

3. **Armazenando o Resultado**

   * `const resultado = media(10, 4, 7);`
     Aqui chamamos a função passando as notas `10`, `4` e `7`.
     A média calculada é **7**.

4. **Estrutura Condicional (if/else)**

   * Se a média for **maior ou igual a 6**, o console exibe `"Aprovado!"`.
   * Caso contrário, exibe `"Reprovado!"`.

5. **Exibindo a Média Formatada**

   * `media(10, 4, 7).toFixed(2)`
     O método **`toFixed(2)`** formata o número para ter **duas casas decimais**.
     Assim, a saída final será:

   ```
   Aprovado!
   Sua média é: 7.00
   ```

---

## Resumo ✅

Neste exercício aprendemos:

* Como criar uma função que **calcula a média de três números**.
* Como usar **estruturas condicionais** para verificar se um aluno foi aprovado ou reprovado.
* Como usar o método **`toFixed(2)`** para formatar números com duas casas decimais.

Esse exercício é útil para treinar **operações matemáticas básicas** e **condições em TypeScript**, muito comuns em programas de notas escolares. 🎓🚀
