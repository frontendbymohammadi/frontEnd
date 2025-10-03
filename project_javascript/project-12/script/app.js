"use strict"

const input1 = document.querySelector(".input");
const icon_eye = document.querySelector(".icon_eye");

function show() {
    if (input1.type === 'password') {
        input1.setAttribute('type', 'text');
        icon_eye.classList.add('hide')
    } else {
        input1.setAttribute('type', 'password');
        icon_eye.classList.remove('hide')
    }
}

// چیز هایی که یاد گرفتم
// setAttribute("vlau","valu")

 