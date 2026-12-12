//Когда оператор spread стоит перед массивом, он разделяет этот массив на отдельные значения, превращая массив в набор параметров, необходимых для вызова функции.

let arr = [1, 2, 3, 4, 5];
function func(num1, num2, num3, num4, num5) {
	return num1 + num2 + num3 + num4 + num5;
};

console.log(func(...arr));

function funcq(n1, n2, n3, n4, n5, n6, n7, n8) {
	return (n1 + n2 + n3 + n4) * (n5 + n6 + n7 + n8);
};

console.log(funcq(1, ...[2, 3, 4], 5, ...[6], ...[7, 8]));

let arrw = [1, 2, 3, 4, 5];
let maxw = Math.max(...arrw);

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let arr3 = ['a', ...arr1, 'b', 'c', ...arr2];
console.log(arr3);

//------------------------------------------------------------------

function funce(s1, s2, s3, s4, s5) {
	return s1 + '-' + s2 + '-' + s3 + '-' + s4 + '-' + s5;
}

console.log(funce(...'abcde')); // выведет 'a-b-c-d-e'

let arre = [...'12345'];
console.log(arre);

let arrr = [...String(12345)]; // получится массив ['1', '2', '3', '4', '5']

//=======================================================================================================

//Оператор rest позволяет получить все лишние параметры в виде массива. Для этого
//в функцию добавляется еще один параметр(обязательно последним), перед которым пишутся 3 точки:


function funct(a, b, ...rest) {
	console.log(a);    // выведет 1
	console.log(b);    // выведет 2
	console.log(rest); // выведет [3, 4, 5]
}

function funcy(...rest) {
	console.log(rest);
}

function funcu(...nums) {
	let sum = 0;

	for (let num of nums) {
		sum += num;
	}

	return sum;
}

let resultu = funcu(1, 2, 3);
console.log(resultu);

//------------------------------------------------------------------

function unitei(...arrs) {
	return arrs;
}

let resulti = unitei([1, 2, 3], [4, 5, 6], [7, 8, 9]);
console.log(resulti); // выведет [ [1, 2, 3,] [4, 5, 6], [7, 8, 9] ]


//-----------------------------------------------------------------

function mergeo(...arrs) {
	return [].concat(...arrs);
}

let resulto = mergeo([1, 2, 3], [4, 5, 6], [7, 8, 9]);
console.log(resulto); // выведет [1, 2, 3, 4, 5, 6, 7, 8, 9]

//-------------------------------------------------------------------

