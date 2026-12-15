document.getElementById("form").addEventListener("submit",function(event){

    var username = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var file = document.getElementById("file");
    var usernameError = document.getElementById("nameerror");
    var emailError = document.getElementById("emailerror");
    var resumeerror = document.getElementById("fileerror");
    usernameError.textContent = ""
    resumeerror.textContent = ""

    var isValid = true;
    if(username === ""){
        usernameError.textContent = "must have a username"
        isValid = false;
    }

    var emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === ""){
        emailError.textContent = "invalid email format";
        isValid = false;
    }
    if (file.files.length === 0){
        resumeerror.textContent = "must have a resume"
        isValid = false;
    }
    if(!isValid){
        return;
    }
    alert("form submitted successfully")
    document.getElementById("form").requestFullscreen();
}
);