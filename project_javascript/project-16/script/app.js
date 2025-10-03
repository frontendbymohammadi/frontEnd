'use strict'


let angel = document.querySelector('.angel');

window.addEventListener('scroll', function () {
    let value = -10 + window.scrollY/60;
    angel.style.transform="skewY("+value+"deg)"
});