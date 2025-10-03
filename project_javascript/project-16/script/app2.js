'use strict'

let box = document.querySelector('.box');
window.addEventListener('scroll', function () {
    let valu = -10 + window.scrollY / 60;
    console.log(valu);
    
    box.style.transform="skewY("+valu+"deg)"
})