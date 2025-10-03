'use strict'

const box_img = document.querySelector('.box_img');
const img = box_img.getElementsByTagName('img');
let i = 0;

function next() {
    img[i].classList.remove('active');
    i= (i + 1) % img.length;
    img[i].classList.add('active');
    
}
function prev() {
    img[i].classList.remove('active');
    i= (i - 1 + img.length) % img.length;
    img[i].classList.add('active');
}