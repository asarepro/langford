let x = '',
    y = 'kojo',
    ko = 300;

let v = 5;

const b = 10033;

console.log(b)


// switch (x) {
//     case 'am':
//         alert('ama')
//         let cc = document.querySelector('.hh');
//         cc.innerHTML = x;
//         console.log(x);
//         break;
    
//     case 1:
//         alert('nooo')
//         break;
    
//     case 'kojo':
//         alert(`You type ${x}`);
//         break;
    
//     case '':
//         let bb = prompt('Enter name: fuck ');
//         break;
    
//     default:
//         alert('baaad')
//         break;


// }


{
    const b = 'dragon';
    console.log(b);
}

console.log(x)

{
    let x = 10
    console.log(x)
}

{
    let x = '1000'
    console.log(x)
}

console.log(!0);


for (let m = 10; m > 0; m--){
    console.log(m);
}


console.log('')

let nn = 1;

do {
    console.log(nn);
    nn++;
}

while (nn <= 3);

let cars = ['ama', 'koko', 'kooo', 100];

let cc = '';

for (let k = 0; k < cars.length; k++){
    console.log(`${k+1}.${cc += cars[k]}`);
}

let ama = function kojo() {
     return 4 + 7;
}

let user = ama();

let c = 'kojo kkkk uuuu kojo';

let mm = c.startsWith('o')

// console.log(vv);
console.log(user);
console.log(mm);



function am() {
    let sum = 0;
    let max = -Infinity;
    for (let i = 0; i < arguments.length; i++){
        sum += arguments[i];
        console.log(sum);

        if (arguments[i] > max) {
            max = arguments[i];
            console.log(max);
        }
    }

}

document.body.style.background = 'gray';




let nm = [2, 5, 10, 50];


am(1, 3, 4, 10);


function nnm(...jj) {
    // let numb = ''
    for (let i = 0; i < arguments.length; i++){
        console.log(`${i + 1}. ${jj[i]}`);
    }
    console.log(jj);
}


nnm(2, 4, 5, 1, 3, 4, 5, 'ama');


let bh = function (a,b=10) {
    return a + b;
}

console.log(bh(40));



// closure
function hjj() {
    let x = 100;

     function kl() {
         console.log(x);
        //  kl();
    }

    kl();
};

hjj();


let g = () => { return 50 * 2 };

console.log(g());


function ee(...a) {
    console.log(a)
    for (let i = 0; i < a.length ; i++) {
        console.log(`${i + 1}. ${a[i]}`)
        
        let user = Number(prompt('Enter item to remove: '));
        let usermove = a.splice(user - 1, 1);
        alert(` item ${usermove} has been removed`);

        document.querySelector('.pd').innerHTML = usermove;
    }

    // let user = Number(prompt('Enter item to remove: '));
    // let usermove = a.splice(user - 1, 1);
    // alert(` item ${usermove} has been removed`);
    
    // document.querySelector('.pd').innerHTML = usermove;

    // console.log(`${i + 1}. ${a[i]}`)


}

// ee('orange', 'banana', 'apple', 'mango', 'pineapple');


function nj() { return 20 * 100 };

console.log(nj());


let yv = function an() {
    let x = 'ak';
    console.log('heloo');

    function cls(d) {
        console.log(`${x} is going to univesty`);
        console.log(`${d} is going to school`)
    }

    // cls();
    cls('kojo')
}


yv();


function abb() {
    let inn = 0
    
    console.log(inn);
}


setTimeout(abb, 4000)


let o = setTimeout(function ()
{
    console.log('hyobjbvjscvbjsvcjs')
}, 2000)


setInterval(
    function () {
        const ddd = new Date();
        document.querySelector('.pd').innerHTML = ddd.toLocaleTimeString();
    }
    , 1000);



// setInterval(() => {
//     alert('heyyyyy')
// }, 3000);    
// // clearTimeout();

let school; // false ;



let mk = setTimeout(() => {
    console.log('nbabasffsfs')
}, 4000);

clearTimeout(mk)


setInterval(
    () => {
        cs = new Date();
        document.querySelector('.pd').innerHTML = cs.toLocaleTimeString()
    },
1000)

const an = {};

an.car = 'ama';
an['hs'] = 'aeorplane';

console.log(this.car, ("car" in an));

let ob = {
    name: ''
};



let button = document.querySelector('#btn');
let buyuser = document.querySelector('#buy');
let page = document.querySelector('.data');

button.addEventListener('click',
    () => {

        if (Number(buyuser.value) == 1) {
            let lii = document.querySelectorAll('.data li');
            lii[0].innerHTML = 'Product Name';
            lii[1].innerHTML = 'Exit';
            lii[2].style.display= 'none'
            lii[2].innerHTML = '';

            lii[3].style.display = 'none'
            lii[3].innerHTML = '';

            // buyuser.value = '';
        }
    }
)


// console.log(ob);






