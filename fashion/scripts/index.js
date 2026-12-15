let menu = document.getElementById('menu');
menu.style.maxHeight = '0px';

function humburger() {
    if (menu.style.maxHeight == '0px') {
        menu.style.maxHeight = '350px';
    }

    else {
        menu.style.maxHeight = '0px';
    }
}