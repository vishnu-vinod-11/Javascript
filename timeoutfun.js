// setTimeout()

console.log("start");
console.log("start 1");
console.log("stop 1");
console.log("end");


// asynchronous
console.log("start");
setTimeout(function(){
    console.log("heloo js");
    
},3000 )
console.log("end");

// set intervell

setInterval(function(){
    console.log("hello");
    
},1000)
 
// clear intervell

let count = 1

let timer = setInterval(function(){
    console.log(count);
    if(count === 5){
        clearInterval(timer)
        console.log("timer stopped");
        
    }
    count++
    
})




