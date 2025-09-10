# Exercício 02 – Função com Parâmetro 👨‍💻✨

Este exercício tem como objetivo mostrar como criar uma função em **TypeScript** que recebe um **parâmetro** (um valor fornecido pelo usuário ou programador) e utiliza esse valor dentro do corpo da função. Aqui, exibimos uma saudação personalizada com o nome informado.

---

## Explicação do Código

```typescript
/**
 * Exercício 02 – Função com parâmetro
 * Criar uma função que receba um nome e exiba "Olá, <nome>".
 */

// Definimos a função chamada "dizerOla" que recebe um parâmetro "nome"
// O tipo do parâmetro é "string", e o tipo de retorno é "void" (não retorna nada).
function dizerOla(nome: string): void {
  // Dentro da função, usamos o console.log para exibir a mensagem personalizada.
  // O template string (delimitado por crases ``) permite inserir variáveis dentro da string usando ${ }.
  console.log(`Olá, ${nome}!`);
}

// Aqui estamos chamando a função duas vezes, passando valores diferentes para o parâmetro "nome".
// Na primeira chamada, o parâmetro "nome" recebe "Eduardo".
dizerOla("Eduardo");

// Na segunda chamada, o parâmetro "nome" recebe "Pietro".
dizerOla("Pietro");
```

---

## Passo a Passo

1. **Definição da Função**

   * `function dizerOla(nome: string): void { ... }`
     Criamos a função `dizerOla`, que espera receber **um parâmetro chamado `nome` do tipo `string`**.
     O tipo de retorno é `void`, ou seja, a função não retorna nada.

2. **Uso de Template Strings**

   * `console.log(\`Olá, \${nome}!\`);` 
     Utilizamos **template strings** para inserir o valor de`nome`diretamente dentro da frase.  
     Exemplo: se`nome = "Eduardo"\`, a saída será **"Olá, Eduardo!"**.

3. **Chamadas da Função**

   * `dizerOla("Eduardo");` → Exibe **"Olá, Eduardo!"**
   * `dizerOla("Pietro");` → Exibe **"Olá, Pietro!"**

---

## Resumo ✅

Neste exercício aprendemos:

* Como **criar uma função** em TypeScript.
* Como **receber parâmetros** em uma função para torná-la mais flexível.
* Como utilizar **template strings** (`${ }`) para concatenar variáveis em uma string.