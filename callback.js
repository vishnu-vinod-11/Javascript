function y (print){
console.log("x is calling");
print()

}
y(function(){
    console.log("y is calling");
    
}
)


function morning(print){
    print()
}

function greet(){
    console.log("good morning");
    
}
morning(greet)