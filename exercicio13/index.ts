/**
 * Exercício 13 – Conversão Celsius → Fahrenheit
 * F = C * 1.8 + 32
 */
function CelsiusFahrenheit(TempC: number): number {
  return TempC * 1.8 + 32;
}

console.log(`A temperatura em Fahrenheit é: ${CelsiusFahrenheit(25)} Fº`);
