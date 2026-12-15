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

function step1(callback){
    setTimeout(()=>{
        console.log("step one called");
        callback()
        
        
    },1000

    )
}

function step2(callback){
    setTimeout(()=>{
        console.log("step two called");
        callback()
        
    },1000
        
    )
}

function step3(callback){
    setTimeout(()=>{
        console.log("step three  called");
        callback()
        
    },1000

    )
}

step1 (
    ()=>{
        step2(
            ()=>{
                step3(
                    ()=>{
                        console.log("all ateps are cleared");
                        
                    }
                )
            }
        )
    }
)