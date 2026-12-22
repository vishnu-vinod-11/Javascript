// async function fetchUsers(){
//     try{
//         const response = await fetch("https://jsonplaceholder.typicode.com/users")
//         const data = await response.json()
//         console.log(data);
        
//     }catch(err){
//         console.log(err);
        
//     }
// }
// fetchUsers()

async function fetchUsers(){
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        const data = await response.json()
        console.log(data [0].username);
        
    }catch(err){
        console.log(err);
        
    }
}
fetchUsers()