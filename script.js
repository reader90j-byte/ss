/* الستارة */
const sentences = ["IN SUMMER", "IN WINTER", "COLLECTION IN", "ALESIA"];
const textElement = document.getElementById("text-squence");
const loader = document.getElementById("loader");
const content = document.getElementById("main-content");
let index = 0;
function animatText() {
  if (index < sentences.length) {
    textElement.textContent = sentences[index];
    setTimeout(() => {
      textElement.classList.add("show");
    }, 100);
    setTimeout(() => {
      textElement.classList.remove("show");
      index++;
      setTimeout(animatText, 600);
    }, 1000);
  } else {
    loader.style.transform = " translateY(-100%)";
    setTimeout(() => {
      document.body.style.overflow = "auto";
      content.classList.add("visible");
    }, 500);
  }
}
window.onload = animatText;
/* الستارة */

const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
burger.onclick = () => {
  nav.classList.toggle("active");
  burger.classList.toggle("active");
};
