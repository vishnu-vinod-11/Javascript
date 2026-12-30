class student {
    display(){
        console.log("heloo");
        
    }
}

let s1 = new student();
let s2 = new student();
s1.display();
s2.display();

class mobile {
    #internalprocess(){
        console.log("internet process run");
        
    }
    call (){
        this.#internalprocess();
        console.log("calling");
        
    }
}

let m1 = new mobile();
m1.call()