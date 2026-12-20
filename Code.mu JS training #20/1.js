let elem = document.querySelector('#elem');
let value = elem.getAttribute('value');

//-------------------------------------------------

let elem = document.querySelector('#elem');
elem.setAttribute('value', '!!!');

//-------------------------------------------------

let elem = document.querySelector('#elem');
elem.removeAttribute('value');

//-------------------------------------------------

let elem = document.querySelector('#elem');
console.log(elem.hasAttribute('value'));

//-------------------------------------------------

let elem = document.querySelector('#elem');
console.log(elem.dataset.num); // выведет 1000
// для создания пользовательского атрибута используем префикс data-, а для его чтения способ .dataset.[атрибут без data-]
// для getAttribute используем полное имя атрибута, вместе с data-

let elem = document.querySelector('#elem');

console.log(elem.getAttribute('data-num'));    // выведет 1000
console.log(elem.getAttribute('data-my-num')); // выведет 2000

//---------------------------------------------------

//<p id="elem" class="www ggg zzz"></p>
let elem = document.querySelector('#elem');

let length = elem.classList.length;
console.log(length);

//----------------------------------------------------
let elem = document.querySelector('#elem');
elem.classList.add('kkk');

//----------------------------------------------------
let elem = document.querySelector('#elem');
elem.classList.remove('ggg');

//----------------------------------------------------
let contains = elem.classList.contains('ggg');
console.log(contains);

//----------------------------------------------------
let elem = document.querySelector('#elem');
elem.classList.toggle('zzz'); //добавляет, если нет, убирает, если есть

//----------------------------------------------------
