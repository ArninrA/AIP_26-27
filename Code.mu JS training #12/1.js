+function () {
	console.log('!'); // выведет '!' сразу
}();

//---------------------------------------------------

let result = function () {
	return '!';
}();

console.log(result); // выведет '!'

//----------------------------------------------------

let sum = 1 + function () {
	return 2;
}();

console.log(sum); // выведет 3

let resultq = function () { return 1; }() + function () { return 2; }();
console.log(resultq);

//----------------------------------------------------

//Чаще всего круглые скобки вызова функции ставят снаружи, вот так:

(function () {
	console.log('!');
})();

//-------------------------------------------------------

(function (str) {
	console.log(str); // выведет '!!!'
})('!!!');

(function (num1, num2) {
	console.log(num1 + num2);
})(1, 2);

//--------------------------------------------------------

(function () {
	return function () {
		console.log('!');
	};
})()(); // выведет '!'

//---------------------------------------------------------

let funce = (function () {
	let num = 1;

	return function () {
		console.log(num);
		num++;
	}
})();

funce(); //выведет 1
funce(); //выведет 2
funce(); //выведет 3
funce(); //выведет 4
funce(); //выведет 5