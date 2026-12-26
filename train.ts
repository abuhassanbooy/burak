/* 
TASK N

Stringni palindrom ekanligini aniqlab true yoki false qaytarsin.

Masalan: palindromCheck("dad") return true


*/
console.log("Task-N")

function palindromCheck(str:string): boolean {
   return str === str.split('').reverse().join('');
 

}


console.log(palindromCheck("dad")); // true
// console.log(palindromCheck("hello"));   // false


