let date = new Date();

console.log(date.getFullYear()); // год
console.log(date.getMonth());    // месяц (0)
console.log(date.getDate());     // день
console.log(date.getDay());      // день недели с воскресенья (0)

console.log(date.getHours());    // часы
console.log(date.getMinutes());  // минуты
console.log(date.getSeconds());  // секунды
console.log(date.getTime());     // специальный формат timestamp, который в JavaScript показывает количество 
                                 //миллисекунд, прошедшее с 1 - го января 1970 года по текущий(или заданный) момент времени.

//------------------------------------------------------------

function addZero(num) {
	if (num >= 0 && num <= 9) {
		return '0' + num;
	} else {
		return num;
	}
}

console.log(
	addZero(date.getFullYear()) + '-' +
	addZero(date.getMonth() + 1) + '-' +
	addZero(date.getDate())
);

//-------------------------------------------------------------

let str = '2025-12-31';
let res = str.split('-').reverse().join('/');

console.log(res); // получим строку '31/12/2025'

//-------------------------------------------------------------

let date = new Date(2025, 10, 5); // установим 5 ноября 2025 года
let day = date.getDay();
let days = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];

console.log(days[day]);

//-------------------------------------------------------------

let now = new Date();
let date = new Date(2015, 11, 4, 23, 59, 59);

let diff = now.getTime() - date.getTime();
console.log(diff);
console.log(diff / (1000 * 60));
console.log(diff / (1000 * 60 * 60));

//-------------------------------------------------------------

let now = new Date();
let date = new Date(2015, 4, 25, 12, 59, 59);

let diff = now - date; // вычитаем два объекта с датами друг от друга
console.log(diff);     // увидим разницу в миллисекундах

//-------------------------------------------------------------

let date = new Date(2018, 0, 35);
console.log(date); // получится 4 февраля

//------------------------------------------------------------------

let date = new Date(2020, 2, 0);

if (date.getDate() == 29) {
	console.log('високосный');
} else {
	console.log('обычный');
}

let year = 2025;
let month = 0;
let day = 32;

let date = new Date(year, month, day);

if (date.getFullYear() == year && date.getMonth() == month && date.getDate() == day) {
	console.log('корректна');
} else {
	console.log('некорректна');

//-------------------------------------------------------------

//найдем все первые числа месяцев текущего года, которые являются воскресеньем:

	let now = new Date();
	let year = now.getFullYear();

	for (let month = 0; month <= 11; month++) {
		let date = new Date(year, month, 1);

		if (date.getDay() == 0) {
			console.log(year + '-' + month + '-1');
		}
	};

//----------------------------------------------------------------

	let date1 = '2020-12-01';
	let date2 = '2019-12-01';
//  В таком случае можно выполнить сравнение этих дат и узнать, какая из этих дат больше:

	console.log(date1 > date2); // выведет true