// variáveis referentes ao elemento que representa o cursor
const cursor = document.querySelector(".cursor");

// Atualiza a posição do elemento com base nos movimentos do cursor
document.addEventListener("mousemove", (e) => {

    const mouseX = e.pageX;
    const mouseY = e.pageY;

    cursor.style.left = `${mouseX - cursor.offsetWidth / 2}px`;
    cursor.style.top = `${mouseY - cursor.offsetHeight / 2}px`;
});