
let eduCount = 0;
let expCount = 0;

function showTip(id) {
    document.getElementById(id).style.display = "inline";
}

function addEducation() {
    eduCount++;
    const div = document.createElement("div");
    div.innerHTML = `
        <input type="text" placeholder="Degree">
        <input type="date" id="eduStart${eduCount}">
        <input type="date" id="eduEnd${eduCount}">
        <button type="button" onclick="this.parentElement.remove()">Remove</button>
    `;
    document.getElementById("educationContainer").appendChild(div);
}

function addExperience() {
    expCount++;
    const div = document.createElement("div");
    div.innerHTML = `
        <input type="text" placeholder="Company Name">
        <input type="date" id="expStart${expCount}">
        <input type="date" id="expEnd${expCount}">
        <button type="button" onclick="this.parentElement.remove()">Remove</button>
    `;
    document.getElementById("experienceContainer").appendChild(div);
}

function countChars() {
    const text = document.getElementById("cover").value.length;
    document.getElementById("charCount").innerText = text + " / 200";
}

function validateForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const resume = document.getElementById("resume").files[0];

    if (name === "" || email === "") {
        alert("Please fill required personal details");
        return false;
    }

    if (resume) {
        const allowedTypes = ["application/pdf",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
        if (!allowedTypes.includes(resume.type)) {
            alert("Only PDF or DOCX allowed");
            return false;
        }
        if (resume.size > 2 * 1024 * 1024) {
            alert("File size must be less than 2MB");
            return false;
        }
    } else {
        alert("Please upload resume");
        return false;
    }

    alert("Application Submitted Successfully!");
    return true;
}
