function showSection(id) {
    let sections = document.querySelectorAll(".section");

    sections.forEach(sec => sec.classList.remove("active"));

    document.getElementById(id).classList.add("active");
}

function submitForm() {
    let name = document.getElementById("name").value;
    let event = document.getElementById("event").value;

    if(name === "" || event === "") {
        document.getElementById("msg").innerText = "Please fill all fields!";
        document.getElementById("msg").style.color = "red";
        return;
    }

    document.getElementById("msg").innerText =
        "Successfully registered " + name + " for " + event;

    document.getElementById("msg").style.color = "green";
}