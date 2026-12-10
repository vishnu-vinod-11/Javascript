console.log(document.getElementById("heading"));
console.log(document.getElementsByClassName("description"));
console.log(document.getElementsByTagName("p"));
console.log(document.getElementsByTagName("p")[2]);
console.log(document.querySelector("description"));
console.log(document.querySelectorAll("description"));

 console.log(document.querySelector("#heading").textContent)
  console.log(document.querySelector("#heading").innerText)
   console.log(document.querySelector("heading").innerHTML)


   document.querySelector("#heading").textcontent = "dom <i>introduction</i>"
    document.querySelector("#heading").innerHTML = "dom <i>introduction</i>"
   
    let heading = document.getElementById("head1")
heading.textContent = "new heading"
heading.style.color = "red"
heading.style.textAlign = "center"
heading.setAttribute("title","heading2")





