/* 


TASK P

Objectni nested array sifatida convert qilib qaytarsin.

Masalan: objectToArray({a: 10, b: 20}) return [["a", 10], ["b", 20]]

*/
console.log("Task-P")

function objectToArray(obj: Record<string, unknown>): [string, unknown][] {
  const result: [string, unknown][] = [];

  for (const key of Object.keys(obj)) {
    result.push([key, obj[key]]);
  }

  return result;
}

console.log(objectToArray({ a: 10, b: 20 }))
