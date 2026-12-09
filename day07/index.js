const lineReader = require("line-reader");
const Promise = require('bluebird');

const eachLine = Promise.promisify(lineReader.eachLine);

let filename = process.argv.slice(2)[0] || 'input.txt';

let answer = 0;

let instr = [];
let loc = [];

eachLine(filename, function(line) {
	let inp = line.split(' is ');
	if(inp[1][0]==='a') {
		loc[inp[0]] = inp[1].split('at ')[1].split(',').map((x)=>parseInt(x));
	} else {
		instr.push([inp[0],inp[1]]);
	}
}).then(function(err) {
	while(loc['SHOVEL']===undefined&&instr.length>0) {
		let test = instr.shift();
		if(test[1][0]==='b') {
			let nodes = test[1].split('between ')[1].split(' and ');
			if(loc[nodes[0]]!==undefined && loc[nodes[1]]!==undefined) {
				loc[test[0]] = [(loc[nodes[0]][0]+loc[nodes[1]][0])/2,
					              (loc[nodes[0]][1]+loc[nodes[1]][1])/2];
			} else {
				instr.push(test);
			}
		} else {
			let parts = test[1].split(' from ');
			if(loc[parts[1]]!==undefined) {
				let delta = parts[0].split(',').map((x)=>parseInt(x));
        loc[test[0]] = [loc[parts[1]][0]+delta[0], loc[parts[1]][1]+delta[1]];
			} else {
				instr.push(test);
			}
		}
	}
	answer = loc['SHOVEL'];
  console.log(answer);
});
