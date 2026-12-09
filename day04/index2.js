const lineReader = require("line-reader");
const Promise = require('bluebird');

const eachLine = Promise.promisify(lineReader.eachLine);

let filename = process.argv.slice(2)[0] || 'input.txt';

let answer = 0;

let barcodes = [];

function minColor(x) {
	for(let i=1;i<x.length;i++) {
		let s=[];
		for(let d=0;d<i;d++) {
			s.push('?');
		}
		let works=true;
		for(let t=0;t<x.length&&works;t++) {
			if(x[t]!=='?') {
				if(s[t%i]==='?') {
					s[t%i]=x[t];
				} else if (s[t%i]!==x[t]) {
					works=false;
				}
			}
		}
		if(works) {
			return i;
		}
	}
	return x.length;
}

let barcode = "";
eachLine(filename, function(line) {
	barcode += line;
}).then(function(err) {
	barcodes.push(barcode.split(''));
	answer = barcodes.map((x)=>minColor(x)).reduce((a,b)=>a+b);
  console.log(answer);
});
