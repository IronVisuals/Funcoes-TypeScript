# Exercício 10 – Função Aprovação ✅❌

Este exercício tem como objetivo mostrar como criar uma função em **TypeScript** que recebe **duas informações**: a **nota do aluno** e a quantidade de **faltas**. Com base nesses valores, a função deve retornar se o aluno foi **"Aprovado"** ou **"Reprovado"**.

---

## Explicação do Código

```typescript
/**
 * Exercício 10 – Função aprovação
 * Criar uma função que receba nota e faltas e retorne "Aprovado" ou "Reprovado".
 */

// Definimos a função chamada "verificarAprovacao".
// Ela recebe dois parâmetros: "nota" (do tipo number) e "faltas" (do tipo number).
// O retorno é uma string, pois a função devolve "Aprovado!" ou "Reprovado!".
function verificarAprovacao(nota: number, faltas: number): string {
  // Verificamos duas condições ao mesmo tempo com o operador lógico "&&":
  // 1) Se a nota é maior ou igual a 6.
  // 2) Se o número de faltas é menor ou igual a 15.
  if (nota >= 6 && faltas <= 15) {
    // Se ambas as condições forem verdadeiras, o aluno está aprovado.
    return "Aprovado!";
  } else {
    // Caso contrário (nota menor que 6 ou faltas maiores que 15), o aluno é reprovado.
    return "Reprovado!";
  }
}

// Aqui usamos "console.log" para exibir o resultado da função no terminal.
// Passamos como parâmetros "nota = 3" e "faltas = 5".
// Como a nota é menor que 6, a função retorna "Reprovado!".
console.log(`Você foi: ${verificarAprovacao(3,5)}`);
```

---

## Passo a Passo

1. **Definição da Função**

   * `function verificarAprovacao(nota: number, faltas: number): string { ... }`
     A função `verificarAprovacao` recebe dois parâmetros: **nota** e **faltas**, ambos numéricos. O retorno é uma **string**.

2. **Condições de Aprovação**

   * `if (nota >= 6 && faltas <= 15)`
     Utilizamos o operador **E lógico (`&&`)** para garantir que **ambas as condições** sejam satisfeitas:
   * Nota **maior ou igual a 6**.
   * Faltas **menores ou iguais a 15**.

3. **Retorno da Função**

   * Se as condições forem verdadeiras → retorna `"Aprovado!"`.
   * Caso contrário → retorna `"Reprovado!"`.

4. **Exibindo o Resultado**

   * `console.log(\`Você foi: \${verificarAprovacao(3,5)}\`);` 
     Como a nota é`3\` (menor que 6), a saída será:

   ```
   Você foi: Reprovado!
   ```

---

## Resumo ✅

Neste exercício aprendemos:

* Como criar uma função que recebe **dois parâmetros** (nota e faltas).
* Como utilizar o operador **E lógico (`&&`)** para verificar múltiplas condições.
* Como retornar diferentes mensagens com base no resultado da condição.

Esse exercício é útil para entender **tomada de decisão** em programas que precisam validar regras, como sistemas de aprovação escolar. 🎓🚀
