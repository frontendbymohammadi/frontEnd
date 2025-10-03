"use strict"

const show = document.querySelector(".show");
const closse = document.querySelector(".close");
const menutop=document.querySelector(".menu_top")
show.addEventListener("click", function () {
    show.classList.toggle("active");
    closse.classList.toggle("n");
    menutop.classList.toggle("row")
})