const lineReader = require("line-reader");
const Promise = require('bluebird');

const eachLine = Promise.promisify(lineReader.eachLine);

let filename = process.argv.slice(2)[0] || 'input.txt';

let answer = 0;

let seed = "";
let pws = 0;
let pwl = 0;

eachLine(filename, function(line) {
	let text = line.split(": ");
	switch(text[0]) {
		case "Seed": seed = text[1]; break;
		case "Password start": pws = parseInt(text[1]); break;
		case "Password length": pwl = parseInt(text[1]); break;
	}
}).then(function(err) {
	console.log(seed);
	console.log(pws);
	console.log(pwl);
	let str = seed;
	for(let step = 1;str.length<pws+pwl;step++) {
		let newstr = str.substring(step-1,step*2-1);
		str += newstr.split("").reverse().join("");
	}
	answer = str.substring(pws-1,pws+pwl-1);
  console.log(answer);
});
