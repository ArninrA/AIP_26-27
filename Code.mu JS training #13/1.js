let i = 1;

function func() {
	console.log(i);
	i++;

	if (i <= 10) {
		func(); // здесь функция вызывает сама себя
	}
}
func();

function funcq(arr) {
	console.log(arr.shift(), arr);

	if (arr.length != 0) {
		funcq(arr);
	}
}

funcq([1, 2, 3]);
//---------------------------------------------------

function getSum(arr) {
	let sum = arr.shift();

	if (arr.length !== 0) {
		sum += getSum(arr);
	}

	return sum;
}

console.log(getSum([1, 5, 3]));

(function getSum(arr) {
	let sum = arr.shift();

	if (arr.length !== 0) {
		sum += getSum(arr);
	}

	console.log(sum);
}([1, 5, 6]))

//---------------------------------------------------

function funcr(arr) {
	for (let elem of arr) {
		if (typeof elem == 'object') {
			funcr(elem);
		} else {
			console.log(elem);
		}
	}
}

funcr([1, [2, 7, 8], [3, 4, [5, [6, 7]]]]);

function funct(arr) {
	let sum = 0;

	for (let elem of arr) {
		if (typeof elem == 'object') {
			sum += funct(elem);
		} else {
			sum += elem;
		}
	}

	return sum;
}

console.log(funct([1, [2, 7, 8], [3, 4, [5, [6, 7]]]]));

//----------------------------------------------------

