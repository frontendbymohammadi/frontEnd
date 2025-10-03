'use strict'

const box_text = document.querySelector(".box_text");
const buttonclick = document.querySelector(".button_click");
const clos = document.querySelector(".clos");
 
buttonclick.addEventListener('click', function () {
    box_text.classList.add('activ');
})
clos.addEventListener("click", function () {
    box_text.classList.remove('activ');
})