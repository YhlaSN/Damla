const modal = document.getElementById("lng-mod");
const btn = document.getElementById("lng-btn");
let gallery = document.querySelector(".gallery");
let leftB = document.getElementById("left");
let rightB = document.getElementById("right");
const Turkmen = document.querySelector(".tkmm");
const Russion = document.querySelector(".russ");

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
 

 const galleryItem = gallery.querySelectorAll('div');
 let currentIndex = 0;
 const totalItems = galleryItem.length;
 
 rightB.addEventListener("click", () => {
     if(currentIndex >= totalItems){
      currentIndex = 0;
      gallery.scrollTo({
        left: 0,
        behavior: "auto"
      });
     }else {
      currentIndex++;
      gallery.scrollTo({
        left: currentIndex * gallery.offsetWidth,
        behavior: "smooth"
      });
     }
 });
 
 leftB.addEventListener("click", () => {
     if(currentIndex <= 0){
      currentIndex = totalItems - 1;
      gallery.scrollTo({
        left: (totalItems - 1) * gallery.offsetWidth,
          behavior: "auto"
      });
     }else {
      currentIndex--;
      gallery.scrollTo({
        left: currentIndex * gallery.offsetWidth,
        behavior: "smooth"
      });
     }
 });

















// function closeModal() {
//     modal.style.display = "none";
// }


// function openModal() {
//     modal.style.display = "block";
// }

// btn.addEventListener("click", function() {
//     openModal();
// });

// const modalCont = document.querySelector('.mod-cont');

// modalCont.addEventListener('click', function() {
//         closeModal();
    
// });

// window.addEventListener("click", function(event) {
//     if (!modalCont.contains(event.target) && event.target !== btn) {
//         closeModal();
//     }
// });