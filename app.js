let menuBtn = document.querySelector(".fa-bars");
let slideOn = document.querySelector(".slide");

function slide(){
   slideOn.classList.toggle("slideon")
   
}
menuBtn.addEventListener("click",slide)