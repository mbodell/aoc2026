const lineReader = require("line-reader");
const Promise = require('bluebird');

const eachLine = Promise.promisify(lineReader.eachLine);

let filename = process.argv.slice(2)[0] || 'input.txt';

let answer = 0;

let seed = "";
let pws = 0;
let pwl = 0;

function reflectLetter(ind) {
	if (ind<=seed.length) {
		return seed[ind-1];
	} else {
		let modind = ind - seed.length;
		let start = Math.trunc(modind ** 0.5);
		for(;start*(start+1)/2<modind;start++) ;
		let num = start*(start+1)/2-modind;
		return reflectLetter(start+num);
	}
}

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
	pws += 100000000000000;
	answer = "";
	for(let i=0;i<pwl;i++) {
		answer += reflectLetter(pws+i);
	}
	console.log(answer);
});
