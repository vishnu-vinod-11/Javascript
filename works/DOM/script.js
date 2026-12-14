let students = [];

let form = document.getElementById('studentForm')
let table = document.getElementById('studentTable')
let editIndex = document.getElementById('editIndex')
form.addEventListener("submit",function(e){
    e.preventDefault();
    const name =document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const roll = document.getElementById('roll').value;
    const subject = document.getElementById('subject').value;

    const student = {name,email,roll,subject}

    if(editIndex.value === ""){
        students.push(student)
    }else{
        students[editIndex.value] = student
        editIndex.value = ""
    }
    form.reset()
    displayStudents()


}


)

function displayStudents(){
    table.innerHTML = ""
    students.forEach((s,index)=>{
        table.innerHTML += `
        <tr>
        <td>${s.name}</td>
        <td>${s.email}</td>
        <td>${s.roll}</td>
        <td>${s.subject}</td>
        <td>
        <button onclick="editStudent(${index})">Edit</button>
        <button onclick="deleteStudent(${index})">Delete</button>
        </td>
        </tr>
        `
    }

    )
}
function editStudent(index){
    const s = students[index]
    document.getElementById('name').value=s.name
     document.getElementById('email').value=s.email
      document.getElementById('roll').value=s.roll
       document.getElementById('subject').value=s.subject
       editIndex.value = index
}

function deleteStudent (index){
    let result = confirm("are you sure you want to delete")
    if(result === true){
        students.splice(index,1)
    displayStudents()
    alert("deleted successfully")
    }else{
        alert("delete cancelled")
    }
    
}
