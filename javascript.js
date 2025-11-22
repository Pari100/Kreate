document.getElementById("hamburger").addEventListener("click", () => {
    document.getElementById("sidebar").style.display="block";
});
let index = 0;
function moveSlider() {
  const slider = document.getElementById("slider");
  const slides = slider.children.length;
  index = (index + 1) % slides; 
  slider.style.transform = `translateX(${-1500 * index}px)`; 
}
