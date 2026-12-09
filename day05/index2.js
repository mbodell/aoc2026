const lineReader = require("line-reader");
const Promise = require('bluebird');

const eachLine = Promise.promisify(lineReader.eachLine);

let filename = process.argv.slice(2)[0] || 'input.txt';

let answer = 0;

let buttons = [];
let numbers = [];
let combo = [];
let comboCnt = [];

function pushButton(val, but) {
	if(but.length===3) {
		// [A] is number
		if(val===0) {
			return parseInt(but[1]);
		} else {
			return 10*val+parseInt(but[1]);
		}
	}
	if(but[1]==='*') {
		// [*A] multiply
		return val * parseInt(but[2]);
	}
	if(but[1]==='/') {
		// [/A] int divide
		return (val / parseInt(but[2])) | 0;
	}
	if(but[1]==='b') {
		// [bksp] which is /10
		return (val / 10) | 0;
	}
	if(but[1]==='o') {
		// [oct] which is octal
		return parseInt(val.toString(8));
	}
	// [A->B]
	return parseInt(val.toString().replaceAll(but[1],but[4]));
}

function pushButtons(value, times, sequence) {
	if(times>0) {
		for(let i=0;i<buttons.length;i++) {
			let val = pushButton(value,buttons[i]);
			if(val<10000) {
				if(comboCnt[val]===undefined||comboCnt[val]<times) {
					if(comboCnt[val]===undefined) {
						numbers.push(val);
					}
					combo[val]=sequence+buttons[i];
					comboCnt[val]=times;
					pushButtons(val, times-1, combo[val]);
				}
			}
		}
	}
}

eachLine(filename, function(line) {
	buttons=line.split(' ');
}).then(function(err) {
	numbers.push(0);
	combo[0]="(no buttons pushed)";
	pushButtons(0,10000,"");
	answer=numbers.reduce((a,b)=>a+b);
  console.log(answer);
});
