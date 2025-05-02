// função responsável por rolar a página até um elemento específico
function scrollToElement(selector) {

  const element = document.querySelector(selector);

  if (element) {
    element.scrollIntoView({behavior: "smooth"});
  }

}