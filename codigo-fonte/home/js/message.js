const messageBox = document.getElementById("message-box");

function displayMessage(type, content) {

    let icon;

    if (type === "success") {

        messageBox.style.backgroundColor = "#198754";
        icon = "<i class='fi fi-sr-check'></i>";

    } else {

        messageBox.style.backgroundColor = "#DC3545";
        icon = "<i class='fi fi-sr-exclamation'></i>";

    }
    
    messageBox.innerHTML = `<p>${icon} ${content}</p>`;
    messageBox.classList.add("show");

    setTimeout(() => {
        messageBox.classList.remove("show");
    }, 1000);

}