/* 
TASK O

Array ichidagi har xil qiymatlardan faqat sonlar yig'indisini hisoblab qaytarsin.

Masalan: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]) return 45


*/
console.log("Task-N")

function calculateSumOfNumbers(arr: unknown[]): number {
  let kas = 0;

  for (const item of arr) {
    if (typeof item === "number") {
      kas += item;
    }
  }

  return kas;
}

console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]))
