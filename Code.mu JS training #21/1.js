let elem = document.querySelector('#elem');
elem.style.color = 'red';

elem.style.cssFloat = 'right'; //исключение

//---------------------------------------------------
let elems = document.querySelectorAll('p');

for (let elem of elems) {
	elem.addEventListener('click', function () {
		this.classList.add('colored'); // добавляем абзацу класс
	});
}

//-------------------------------------------------------
let button = document.querySelector('#button');
let elem = document.querySelector('#elem');

button.addEventListener('click', function () {
	elem.classList.toggle('active');
});

//-------------------------------------------------------

