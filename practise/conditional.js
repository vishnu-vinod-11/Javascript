// const age = 10
// if (age>=18){
//     console.log("you can vote");
    
// }else{
//     console.log("you cannot vote");
    
// }

// const num = 89
// if (num%2 === 0){
//     console.log("Even number")
// }else{
//     console.log("odd number");
    
// }



                             // practising number and loop questions


// printing all prime numbers 

for (let number = 2; number<=100;number++){
    let isPrime = true;

    for (let divisor =2; divisor < number; divisor++){
        if (number % divisor === 0){
            isPrime = false;
            break;

        }
    }
    if (isPrime){
    console.log(number);
}

    
}


