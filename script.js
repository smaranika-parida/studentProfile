// Greeting Message
window.onload = function() {
    let name = document.getElementById("studentName").innerText;
    alert("Welcome, " + name + "!");
}

// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
    let name = document.getElementById("name").value;
    let studentClass = document.getElementById("class").value;
    let message = document.getElementById("message").value;

    if (name === "" || studentClass === "" || message === "") {
        alert("Please fill all fields!");
        e.preventDefault();
    } else {
        alert("Form submitted successfully!");
    }
});

// Dark Mode Toggle
function toggleMode() {
    document.body.classList.toggle("dark");
}

// Add Subject Dynamically
function addSubject() {
    let input = document.getElementById("newSubject").value;
    let ul = document.querySelector(".subjects");

    if (input === "") {
        alert("Enter subject!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = input;
    ul.appendChild(li);

    document.getElementById("newSubject").value = "";
}

// Calculate Average Marks
function calculateAverage() {
    let marks = [85, 90, 88];
    let sum = marks.reduce((a, b) => a + b, 0);
    let avg = sum / marks.length;

    document.getElementById("avg").innerText = "Average Marks: " + avg;
}