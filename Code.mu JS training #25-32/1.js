//<div id="elem"><!--com-->text<span>tag</span></div>

let elem = document.querySelector('#elem');

console.log(elem.firstChild);        // комментарий
console.log(elem.firstElementChild); // тег span

//-------------------------------------------------------
// childNodes возвращает массив узлов элемента

console.log(elem.childNodes[0]);
console.log(elem.childNodes[1]);
console.log(elem.childNodes[2]);

for (let node of elem.childNodes) {
	console.log(node);
}

//-------------------------------------------------------

//Все узлы имеют свойство nodeType. Его значение числовое: 1 для элементов, 3 для текстовых узлов, 8 для комментариев
//Для изменения содержания текста или комментария существуют свойства nodeValue и data, Для элементов есть свойство innerHTML

//тег textarea, представляет собой многострочное поле ввода <textarea id="elem">text</textarea>

let elem = document.querySelector('#elem');
console.log(elem.value); // выведет 'text'

//-----------------------------------------------------------

//<input id="elem" disabled>
let elem = document.querySelector('#elem');
console.log(elem.disabled); // выведет true
elem.disabled = false;
//--------------------------------------------------------------

//<input type="checkbox" id="elem">
let elem = document.querySelector('#elem');
console.log(elem.checked);

//------------------------------------------------------------

//Давайте теперь поработаем с радиокнопками. Они представляют собой группу переключателей, из которых может быть выбран только один.
//Чтобы несколько радиокнопочек были группой, они должны иметь одинаковое значение атрибута name:
//<input type="radio" name="elem">
//<input type="radio" name="elem">
//<input type="radio" name="elem">

let radios = document.querySelectorAll('input[type="radio"]');
let button = document.querySelector('#button');

button.addEventListener('click', function () {
	for (let radio of radios) {
		if (radio.checked) {
			console.log(radio.value);
		}
	}
});

//------------------------------------------------------------------------------

let elem = document.querySelector('#elem');

elem.addEventListener('change', function () { //change - любые изменения
	console.log(this.value);
});

//Следующее событие, которое мы изучим, называется input. Оно возникает каждый раз при вводе нового символа в инпут или textarea
elem.addEventListener('input', function () {
	console.log(this.value);
});

//<input id="elem" value="text">
//<input type="submit" id="button">

let elem = document.querySelector('#elem');
let button = document.querySelector('#button');

button.addEventListener('click', function () {
	elem.focus();
});

