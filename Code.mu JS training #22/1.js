let parent = document.querySelector('#parent');
let text = parent.firstElementChild.textContent;

let parent = document.querySelector('#parent');
let text = parent.lastElementChild.textContent;

let parent = document.querySelector('#parent');
let elems = parent.children;

for (let elem of elems) {
	console.log(elem.textContent);
}

//------------------------------------------------

let elem = document.querySelector('#elem');
let id = elem.parentElement.id;

//--------------------------------------------------
//Метод closest ищет ближайший родительский элемент, подходящий под указанный CSS селектор, при этом сам элемент тоже включается в поиск.
let elem = document.querySelector('#child');
let parent = elem.closest('.www');
console.log(parent.id); // 'parent2'

//-------------------------------------------------
//Свойство previousElementSibling содержит предыдущий элемент, находящийся в этом же родителе. Если такого элемента нет - возвращается null.
let elem = document.querySelector('#elem');
let text = elem.previousElementSibling.textContent;

console.log(text);
//Свойство nextElementSibling содержит следующий элемент, находящийся в этом же родителе. Если такого элемента нет - возвращается null.

//----------------------------------------------------
//Метод getElementById позволяет получить элемент страницы по его атрибуту id
let elem = document.getElementById('elem');
elem.value = '!!!';

//----------------------------------------------------
//Метод getElementsByTagName позволяет получить элементы страницы по имени тега.
let elems = document.getElementsByTagName('p');

for (let elem of elems) {
	elem.innerHTML = '!!!';
}

//----------------------------------------------------
//Метод getElementsByClassName позволяет получить элементы страницы по их классу
let elems = document.getElementsByClassName('www');

for (let elem of elems) {
	elem.innerHTML = '!!!';
}

//-------------------------------------------------------
