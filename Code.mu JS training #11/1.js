let num1 = 1; // окружение {num1: 1}
let num2 = 2; // окружение {num1: 1, num2: 2}

// Поменяем переменную num1:
num1 = 123; // окружение {num1: 123, num2: 2}

let ars = function () { }; 

//-------------------------------------------

function test() {
	let num = 1; // переменная родительской функции

	return function () {
		// лексическое окружение = {num: 1}
	}
}

//-----------------------------------------------

function createCounter() {
	let count = 0; // эта переменная будет жить в замыкании

	// Возвращаемая функция — это и есть замыкание:
	// она «запоминает» переменную count из внешнего окружения
	return function () {
		count++;          
		return count;
	};
};

const counter = createCounter(); // createCounter отработала, но count не умерла

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

const counterA = createCounter();
const counterB = createCounter();

console.log(counterA()); // 1
console.log(counterA()); // 2
console.log(counterB()); // 1 своя независимая count

//-----------------------------------------------

function funcq() {
	let num = 0;

	return function () {
		console.log(num);
		num++;
	};
}

let testq = funcq;

testq()();
testq()();
testq()();

funcq()();
funcq()();
funcq()();

//-----------------------------------------------------

let numw = 1;

function testw() {
	return function () {
		console.log(numw);
		numw++;
	};
}

let func1w = testw(); // первый счетчик
func1w();  // выведет 1
func1w();  // выведет 2

let func2w = testw(); // второй счетчик
func2w();  // выведет 3
func2w();  // выведет 4