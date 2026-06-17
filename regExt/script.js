const string = 'Nano';
const regex = /\w\d\w\d/g;

console.log(string.search(regex));
console.log(string.match(regex));
console.log(string.replace(regex, '*'));


let str1  = 'my name is R2D2';
let str2  = 'my name is r2d2';
let str3 = 'my name is n2d2';

console.log(str1.match(regex));
console.log(str2.match(regex));
console.log(str3.match(regex));

