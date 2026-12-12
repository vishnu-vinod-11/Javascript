function saveData (){
    let name = "vishnnu"
    sessionStorage.setItem("name",name)
    sessionStorage.setItem("age",20)

    console.log("data saved");
    
}
saveData()

function saveData (){
    let age = 20;
    sessionStorage.getItem("age",age)
    console.log("datas saved");
    
}
saveData()


