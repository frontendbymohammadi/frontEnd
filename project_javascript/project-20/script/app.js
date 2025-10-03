'use strict'

const titel = document.querySelectorAll('.titel');

titel.forEach(item => {
    item.addEventListener('click', function () {
        item.classList.toggle('activ');
        const content = item.nextElementSibling;
        if (content.style.height) {
            content.style.height = null
        } else {
            content.style.height = content.scrollHeight + 'px';
        }
    })
    
});
