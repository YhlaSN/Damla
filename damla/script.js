const modal = document.getElementById("lng-mod");
const btn = document.getElementById("lng-btn");
let slides = document.querySelectorAll(".gallery div");
let left = document.getElementById("left");
let right = document.getElementById("right");
const Turkmen = document.querySelector(".tkmm");
const Russion = document.querySelector(".russ");
let imagesIndex = 0;

btn.addEventListener("click", function() {
   if( modal.style.display === "none"){
     modal.style.display = "block";
   } else {
     modal.style.display = "none";
   }
 });

 document.addEventListener("click", function(e) {
    if(!modal.contains(e.target) && e.target !== btn){
        modal.style.display = "none";
    }
});
 
 Turkmen.addEventListener("click", function() {
  btn.textContent = this.textContent;
   modal.style.display = "none";
 });

 Russion.addEventListener("click", function() {
  btn.innerHTML = "Russian";
   modal.style.display = "none";
 });
 
 





function show(index){
slides.forEach(slide => {
  slide.classList.remove("active")
})

slides[index].classList.add("active");
imagesIndex = index;
}

left.addEventListener("click", () => {
  let index = imagesIndex - 1;
  if(index < 0){
    index = slides.length - 1;
  }
  show(index);
})

right.addEventListener("click", () => {
  let index = imagesIndex + 1;
  if(index >= slides.length){
    index = 0;
  }
  show(index);
})

show(0);

setInterval(() => {
  let nextIndex = (imagesIndex + 1) % slides.length;
  show(nextIndex);
}, 5000);