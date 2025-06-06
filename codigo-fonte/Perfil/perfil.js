document.getElementById("avatarInput").addEventListener("change", function(event) {
    let file = event.target.files[0];
    if (file) {
        let reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById("avatarPreview").src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});

window.onload = function() {
    let savedAvatar = localStorage.getItem("userAvatar");
    if (savedAvatar) {
        document.getElementById("avatarPreview").src = savedAvatar;
    }
};

document.getElementsById("nameInput").addEventListener("change" , function(event) {
    let reader = new Text.getElementById("nameInput").src = e.target.result;
    reader.onload = function(e) {
        document.getElementsById(nameInput).src = e.target.result;
    };
    reader.text;

}