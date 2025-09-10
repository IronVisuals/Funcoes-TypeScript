# Exercício 01 – Função de Saudação

Este exercício tem como objetivo apresentar o conceito de função em TypeScript, utilizando uma função simples que exibe uma mensagem de saudação no console.

## Explicação do Código

```typescript
function saudacao(): void {
  console.log("Olá, Mundo!");
}
saudacao();
```

### Passo a Passo

1. **Definição da Função**
   - `function saudacao(): void { ... }`
   - Aqui, criamos uma função chamada `saudacao`. O tipo de retorno é `void`, indicando que a função não retorna nenhum valor.

2. **Exibição da Mensagem**
   - `console.log("Olá, Mundo!");`
   - Dentro da função, usamos o comando `console.log` para exibir a mensagem `"Olá, Mundo!"` no terminal.

3. **Chamada da Função**
   - `saudacao();`
   - Após definir a função, ela é chamada para executar o código que está dentro dela, mostrando a saudação no console.

## Resumo

Este exercício demonstra como criar e utilizar uma função em TypeScript para exibir uma mensagem simples. É uma ótima introdução para quem está começando a aprender sobre funções e saída de