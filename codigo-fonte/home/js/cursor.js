const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

    const mouseX = e.pageX;
    const mouseY = e.pageY;

    cursor.style.left = `${mouseX - cursor.offsetWidth / 2}px`;
    cursor.style.top = `${mouseY - cursor.offsetHeight / 2}px`;

});