"use strict"

const closse = document.querySelector("#close");
const open = document.querySelector("#open");
const circel = document.querySelector(".circel");

closse.addEventListener('click', function () {
    circel.classList.add('show');
})
