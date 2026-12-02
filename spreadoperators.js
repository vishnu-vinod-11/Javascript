let numbers = [1,2,3,4]
console.log(...numbers);


let num1 = [1,2,3,4,5]
let num2 = [6,7,8,9,10]
let num3 = [...num1,...num2]

console.log(num3);


let object1 ={name:"anu"}
let object2 = {age :29}
let object3 = {...object1,...object2}

console.log(object3);
