// prime numbers

for ( let number = 2; number <= 100; number++){
    let isPrime = true;

    for (let divisor =2; divisor < number; divisor++){
        if (number % divisor ===0){
            isPrime = false;
            break;
        }


    }

    if (isPrime) {
        console.log(number);
    }
}

// factorial number
let num = 5;
let factorial = 1;

for (let i = 1; i <= num; i++) {
    factorial = factorial * i;
}

console.log(factorial)





// check whether a number is a palindrome

let number = 121;
let original = number;
let reversed = 0;

while (number > 0) {
    let digit = number % 10;
    reversed = reversed * 10 + digit;
    number = Math.floor(number / 10);
}

if (original === reversed) {
    console.log("Palindrome");
} else {
    console.log("Not Palindrome");
}