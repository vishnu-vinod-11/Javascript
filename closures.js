// function house() {
//     let room = "pillow";

//     function bed () {
//         console.log(room);
        
//     }

//     return bed;

// }
// let result = house()
// result();

function outer() {
    let num = 40;

    function inner(){
        num++;
        console.log(num);
        
    }
    return inner;

}
let result = outer();

result();
result();
