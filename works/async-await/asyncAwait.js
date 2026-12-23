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

// async function fetchUsers(){
//     try{
//         const response = await fetch("https://jsonplaceholder.typicode.com/users")
//         const data = await response.json()
//         console.log(data [0].username);
        
//     }catch(err){
//         console.log(err);
        
//     }
// }
// fetchUsers()

// async function fetchUsers(){
//     try{
//         const response = await fetch("https://jsonplaceholder.typicode.com/users")
//         const data = await response.json()
        
        
        
//     }catch(err){
//         console.log(err);
        
//     }
// }
// fetchUsers()


async function fetchusers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        console.log(response);

        const data = await response.json();
        console.log(data);

        const div = document.getElementById("users");

        data.forEach((users, index) => {
            const useCard = document.createElement('div');

            useCard.innerHTML = `
                <h2>${index + 1}. ${users.name}</h2>
                <p><b>Email:</b> ${users.email}</p>
                <p><b>Phone:</b> ${users.phone}</p>
                <p><b>Address:</b> ${users.address.street}, ${users.address.suite}</p>
                <p><b>City:</b> ${users.address.city}</p>
            `;

            div.appendChild(useCard);
        });

    } catch (err) {
        console.log(err);
    }
}

fetchusers();