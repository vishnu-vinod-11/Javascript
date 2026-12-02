function countdown(n){
    if(n==10){
        console.log("done");
        return;
        
    }

    console.log(n);
    countdown(n+1)
    
}
countdown(1)

