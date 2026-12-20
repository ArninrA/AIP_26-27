let elem1 = document.querySelector('#elem1');
let elem2 = document.querySelector('#elem2');
let elem3 = document.querySelector('#elem3');

console.log(elem1);
console.log(elem2);
console.log(elem3);

let elem = document.querySelector('#parent input');
console.log(elem);

let elem = document.querySelector('.elem');
console.log(elem); // здесь будет первый инпут из всех

console.log(elem.textContent);
elem.textContent = '!!!';

console.log(elem.innerHTML);

console.log(elem.id);   // выведет 'elem'
console.log(elem.type); // выведет 'text'

elem.value = 'new text';
console.log(elem.value);
//---------------------------------------------------------

let button = document.querySelector('#button');
button.addEventListener('click', function () {
	console.log('!!!');
});

button = document.querySelector('#button');
button.addEventListener('click', func);

function func() {
	console.log('!!!');
	console.log(this.value);       //this указывает на элемент, в котором произошло событие
	this.value = 'eeee';
}

//кроме того, можно привязать несколько функций к обработчику, или одну функцию к нескольким обработчикам
//---------------------------------------------------------

/* для инпута существуют события focus - фокус ввода и blur - потеря фокуса ввода*/

/* При работе с атрибутами существует исключение - это атрибут class. Это слово
является специальным в JavaScript и поэтому мы не можем просто написать elem.class, 
чтобы считать значение атрибута class. Вместо этого следует писать elem.className.*/

//---------------------------------------------------------------

let elems = document.querySelectorAll('.www');

for (let elem of elems) {
	elem.textContent = elem.textContent + '!';
}
//----------------------------------------------------------------

let elems = document.querySelectorAll('p');

for (let elem of elems) {
	elem.addEventListener('click', func);
}

function func() {
	console.log(this.textContent); // выводим текст абзаца
}

//--------------------------------------------------------------------

/* для отвязки обработчика событий:
this.removeEventListener('click', func);
*/

