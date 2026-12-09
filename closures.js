function house() {
    let room = "pillow";

    function bed () {
        console.log(room);
        
    }

    return bed;

}
let result = house()
result();

// closure

// function outer (){
//     let inner = "50"
//     function num () {
//         console.log(inner);
        
//     }

//     return num;
// }
// let res = outer()
// res ();

function outer(){
    let a =20;

    function inner(){
        console.log(a);
        
    }
    return inner;

}

let result1 = outer();
result1();