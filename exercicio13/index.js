/**
 * Exercício 13 – Conversão Celsius → Fahrenheit
 * F = C * 1.8 + 32
 */
function CelsiusFahrenheit(TempC) {
    return TempC * 1.8 + 32;
}
console.log("A temperatura em Fahrenheit \u00E9: ".concat(CelsiusFahrenheit(25), " F\u00BA"));
