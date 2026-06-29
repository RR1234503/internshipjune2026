function addContact() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if(name === "" && email === ""){
        alert("Name and Email are mandatory");
        return;
    }

    else if(name === ""){
        alert("Name is mandatory");
        return;
    }

    else if(email === ""){
        alert("Email is mandatory");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <strong>${name}</strong><br>
        ${email}<br>
        ${message}
        <br><br>
        <button onclick="deleteContact(this)">Delete</button>
    `;

    document.getElementById("contactList").appendChild(li);

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
}
function deleteContact(button){
    button.parentElement.remove();
}