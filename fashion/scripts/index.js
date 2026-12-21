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


    



function buynow(a,b) {
    const phone = '233594916464';

    const msg = 'Hello I like ths ${a} price: ${b} ghc';

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)} `;

    window.open(url, '_blank');
}