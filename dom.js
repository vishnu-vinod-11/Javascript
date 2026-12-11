console.log(document.getElementById("heading"));
console.log(document.getElementsByClassName("description"));
console.log(document.getElementsByTagName("p"));
console.log(document.getElementsByTagName("p")[2]);
console.log(document.querySelector("description"));
console.log(document.querySelectorAll("description"));

 console.log(document.querySelector("#heading").textContent)
  console.log(document.querySelector("#heading").innerText)
   console.log(document.querySelector("#heading").innerHTML)


   document.querySelector("#heading").textcontent = "dom <i>introduction</i>"
    document.querySelector("#heading").innerHTML = "dom <i>introduction</i>"
   
let heading = document.getElementById("head1")
heading.textContent = "new heading"
heading.style.color = "red"
heading.style.textAlign = "center"
 heading.setAttribute("title","heading2")


 let para1 = document.querySelector("p")
 para1.classList.add("highlight")
 para1.classList.remove("highlight")
para1.classList.toggle("highlight")
para1.remove()


let para2 = document.createElement("p")
para2.textContent = "that is a really nice tree and also the tree grow 10cm in monthly for 100 years "
para2.style.color = "green"
para2.style.fontSize = "30px"
para2.style.fontFamily = 'sans serif'
para2.style.width = '450px'
para2.style.textAlign ="justify"

document.body.appendChild(para2)



function dispalyfruits(){
let fruits = ["apple","orange","kiwi","banana","passion fruit","strawberry"]

let fruitlistElement = document.querySelector("ul")
fruits.forEach(fruit=>{
    let li = document.createElement("li")
    li.textContent = fruit
    fruitlistElement.appendChild(li)
}

)

}





