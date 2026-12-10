let arr = [10,20,30,40,50]
console.log(arr);
let [a,b,c,,e,f=60] =arr

console.log(a);
console.log(b);
console.log(c);
// console.log(d);
console.log(e);
console.log(f);


// object destructuring

let obj = {
    name: "neymar",
    age:34
}

let {name,age} = obj
console.log(age);







