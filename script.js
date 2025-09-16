/**
 * Calcula a soma de todos os números primos menores ou iguais a um número fornecido.
 * @param {number} num O número limite para a soma dos primos.
 * @returns {number} A soma de todos os números primos até 'num'. Retorna 0 se 'num' for menor que 2.
 */
function sumPrimes(num) {
  // Se o número for menor que 2, não há primos para somar.
  if (num < 2) {
    return 0;
  }

  // Cria um array booleano para marcar quais números são primos.
  // Inicialmente, assume-se que todos os números até 'num' são primos.
  const isPrime = new Array(num + 1).fill(true);

  // 0 e 1 não são números primos.
  isPrime[0] = false;
  isPrime[1] = false;

  // Implementa o Crivo de Eratóstenes para encontrar todos os números primos.
  // Iteramos até a raiz quadrada de 'num' porque qualquer fator maior
  // que a raiz quadrada já terá um fator correspondente menor que a raiz.
  for (let p = 2; p * p <= num; p++) {
    // Se isPrime[p] for verdadeiro, então 'p' é um número primo.
    if (isPrime[p]) {
      // Marca todos os múltiplos de 'p' como não primos.
      // Começamos de p*p porque múltiplos menores já terão sido marcados
      // por números primos menores.
      for (let i = p * p; i <= num; i += p) {
        isPrime[i] = false;
      }
    }
  }

  // Soma todos os números primos encontrados.
  let sum = 0;
  for (let i = 2; i <= num; i++) {
    if (isPrime[i]) {
      sum += i;
    }
  }

  // Retorna a soma total dos números primos.
  return sum;
}

// Exemplos de uso:
console.log(`A soma dos primos até 10 é: ${sumPrimes(10)}`); // Saída esperada: 17 (2 + 3 + 5 + 7)
console.log(`A soma dos primos até 977 é: ${sumPrimes(977)}`); // Saída esperada: 73156
console.log(`A soma dos primos até 1 é: ${sumPrimes(1)}`); // Saída esperada: 0
