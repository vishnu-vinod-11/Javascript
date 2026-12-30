

const students = [
    {
        id: 1,
        Name: "Arish",
        Email: "arish@gmail.com",
        phone: "1234567890"
    },
    {
        id: 2,
        Name: "rahul",
        Email: "rahul@gmail.com",
        phone: "1234567890",
        city: "Nemmara"
    },
    {
        id: 3,
        Name: "asif",
        Email: "asif@gmail.com",
        phone: "12346790",
        city: "chitoor"
    },
    {
        id: 4,
        Name: "summith",
        Email: "sumith@gmail.com",
        phone: "123409876",
        city: "vattekad"
    },
    {
        id: 5,
        Name: "jishnu",
        Email: "",
        phone: "4567890126",
        city: "pallavor"
    },
    {
        id: 6,
        Name: "sanjay",
        Email: "sanjay@gmail.com",
        phone: "4567890125",
        city: "vattekad"
    },
    {
        id: 7,
        Name: "Arjun",
        Email: "Arjun@gmail.com",
        phone: "4567890127",
        city: "elvencherry"
    },
    {
        id: 8,
        Name: "Akash",
        Email: "Akash@gmail.com",
        phone: "4567890128",
        city: "thrissur"
    },
    {
        id: 9,
        Name: "maneesh",
        Email: "maneesh@gmail.com",
        phone: "1234567890",
        city: "palakkad"
    },
    {
        id: 10,
        Name: "Adith",
        Email: "adith@gmail.com",
        phone: "09876543210",
        city: "vadavanoor"
    }
];

const loadBtn = document.getElementById("loadBtn");
const resetBtn = document.getElementById("resetBtn");
const studentContainer = document.getElementById("studentContainer");

loadBtn.addEventListener("click", function () {

    alert("Button clicked!");

    students.forEach(function (student) {

        studentContainer.innerHTML += `
            <div class="student-card">
                <h2>${student.Name}</h2>
                <p><strong>ID:</strong> ${student.id}</p>
                <p><strong>Email:</strong> ${student.Email || "Not provided"}</p>
                <p><strong>Phone:</strong> ${student.phone}</p>
                <p><strong>City:</strong> ${student.city || "Not provided"}</p>
            </div>
        `;

    });

});

resetBtn.addEventListener("click", function () {
    studentContainer.innerHTML = "";
});
