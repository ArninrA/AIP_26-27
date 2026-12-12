let arr = ['John', 'Smit', 'development', 'programmer', 2000];

let [name, surname, departament, position, salary] = arr;
/////////////////////////////////////////////////////////////
function func() {
	return ['John', 'Smit', 'development', 'programmer', 2000];
}

let [name, surname, departament, position, salary] = func();
/////////////////////////////////////////////////////////////

let [name,,, position,] = arr;
//--------------------------------------------------------------------------

let arrq = [2025, 12, 31, 23, 59, 59];
let [year, month, day, ...time] = arrq;

//--------------------------------------------------------------------------

let arrw = [2025, 12, 31];
let [year, month, day = 1] = arrw;

console.log(year);  // выведет 2025
console.log(month); // выведет 12
console.log(day);   // выведет 31

let [year, month, day = func()] = arrw;
//----------------------------------------------------------------------------

let arre = [2025, 12, 31];
let yeare;
let monthe;
let daye;

[yeare, monthe, daye] = arre;

//--------------------------------------------------------------------------

let objr = {
	yearr: 2025,
	monthr: 12,
	dayr: 31,
};

let { yearr, monthr, dayr } = objr;

console.log(yearr);  // выведет 2025
console.log(monthr); // выведет 12
console.log(dayr);   // выведет 31

let { yearr: y, monthr: m, dayr: d } = objr;

console.log(y); // выведет 2025
console.log(m); // выведет 12
console.log(d); // выведет 31

let { yearr = 2025, monthr, dayr } = objr;

console.log(yearr);  // выведет 2025
console.log(monthr); // выведет 1
console.log(dayr);   // выведет 31

//-----------------------------------------------------------------------------

let obj = {
	year: 2025,
	month: 12,
	day: 31,
};

let year, month, day; // объявим переменные заранее

({ year, month, day } = obj);

//------------------------------------------------------------------------------

funct([2025, 12, 31], [2026, 11, 30]);

function funct([year1, month1, day1], [year2, month2, day2]) {
	console.log(year1);  // выведет 2025
	console.log(month1); // выведет 12
	console.log(day1);   // выведет 31

	console.log(year2);  // выведет 2026
	console.log(month2); // выведет 11
	console.log(day2);   // выведет 30
}

