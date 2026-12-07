let arr = [1, 2, 3, 4, 5];

let res = arr.map(function (elem, index) {
	return elem * index;
});

console.log(res);

let arrq = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];

let result = arrq.map(function (elem) {
	return elem.map(function (num) {
		return num * num;
	});
});

console.log(result);

//----------------------------------------------

let arrw = [1, 2, 3, 4, 5];
let sumw = 0;

arrw.forEach(function (elem) {
	sumw += elem;
});

let arrww = ['a', 'b', 'c', 'd', 'e'];

arrww.forEach(function (elem, ind) {
	console.log(elem, ind);
});

//-------------------------------------------------

let arre = [-2, 5, 1, -5, -1, 1, 3, 4, -1];

let rese = arre.filter(elem => {
	if (elem >= 0) {
		return true;
	} else {
		return false;
	}
});

console.log(rese);

//-------------------------------------------------

let arrr = [1, 2, 3, 4, 5];

let checkr = arrr.every(function (elem) {
	if (elem >= 0) {
		return true;
	} else {
		return false;
	}
});

console.log(checkr);

//--------------------------------------------------

let arrt = [2, 4, 6, 8];

let resultt = arrt.some(elem => elem % 2 == 0);
console.log(resultt);

//--------------------------------------------------

let arry = ['abc', 'defg', 'kl', 'mn'];

let resy = arry.find(function (elem) {
	return elem.length == 2;
});

console.log(resy);

//--------------------------------------------------

let arru = [1, 2, 3, 4, 5];

let resu = arru.findIndex(function (elem) {
	return elem % 2 == 0;
});

console.log(resu);

//--------------------------------------------------

let arri = [1, 2, 3, 4, 5];

let resi = arri.findLast(function (elem) {
	return elem > 0;
});

console.log(resi);

//--------------------------------------------------

let arro = ['a', 'b', 'c', 'd'];

let reso = arro.findLastIndex(function (elem) {
	return elem === 'f';
});

console.log(reso);

//--------------------------------------------------

//массив.reduce(function(промежуточный результат, элемент, индекс, массив) {
//return новый промежуточный результат;
//}, начальное значение);

let arrp = [1, -2, -3, 4, 5, -6];

let resp = arrp.reduce(function (sum, elem) {
	if (elem >= 0) {
		return sum + elem;
	} else {
		return sum;
	}
}, 0);

console.log(resp);

//----------------------------------------------------

let arra = [1, 2, 3, 4, 5, 6];

let resa = arra.reduceRight(function (sum, elem) {
	return sum + elem;
}, 0);

console.log(resa);