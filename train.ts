/* 

TASK M

Array ichidagi har bir raqam uchun raqamning o'zi va uning 
kvadratidan tashkil topgan object hosil qilib qaytarsin.

Masalan: getSquareNumbers([1, 2, 3]) 
return [{number: 1, square: 1}, ...]



*/
console.log("M_task");

function getSquareNumbers(nums: number[]) {
  return nums.map((n) => ({
    number: n,
    square: n * n,
  }));
}

// call:
console.log(getSquareNumbers([1, 2, 3]));


