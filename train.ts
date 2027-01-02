/* 


TASK Q

Objectda berilgan string propertysi borligini tekshirsin.
Masalan: hasProperty({name: "BMW"}, "name") → true
*/
console.log("Task-P")

function hasProperty(obj: object, prop: string): boolean {
  for (const key of Object.keys(obj)) {
    if (key === prop) {
      return true;
    }
  }

  return false;
}

console.log(hasProperty({ name: "BMW" }, "name"));  // true
