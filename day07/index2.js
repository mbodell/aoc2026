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
	let cnt = 0;
	let unchanged=instr.length;
	while((loc['SHOVEL']===undefined||loc['X']===undefined)&&instr.length>0&&cnt<unchanged) {
		cnt++;
		if(cnt>=unchanged) {
			console.log(`Went through ${cnt} times and failed each time`);
			console.log(instr);
			console.log(loc);
			console.log(`Shovel is ${loc['SHOVEL']}`);
			console.log(`X is ${loc['X']}`);
		}
		let test = instr.shift();
		if(test[1][0]==='b') {
			let nodes = test[1].split('between ')[1].split(' and ');
			if(loc[nodes[0]]!==undefined && loc[nodes[1]]!==undefined) {
				loc[test[0]] = [(loc[nodes[0]][0]+loc[nodes[1]][0])/2,
					              (loc[nodes[0]][1]+loc[nodes[1]][1])/2];
        unchanged--;cnt=0;
			} else if (loc[test[0]]!==undefined) {
				if(loc[nodes[0]]!==undefined) {
					loc[nodes[1]] = [(2*loc[test[0]][0])-loc[nodes[0]][0],
						               (2*loc[test[0]][1])-loc[nodes[0]][1]];
					unchanged--;cnt=0;
				} else if (loc[nodes[1]]!==undefined) {
					loc[nodes[0]] = [(2*loc[test[0]][0])-loc[nodes[1]][0],
						               (2*loc[test[0]][1])-loc[nodes[1]][1]];
					unchanged--;cnt=0;
				} else {
				console.log(`couldn't do ${test} since missing at least one of ${nodes[0]},${loc[nodes[0]]} and ${nodes[1]},${loc[nodes[1]]} and ${test[0]},${loc[test[0]]}`); 
					instr.push(test);
				}
			} else {
				console.log(`couldn't do ${test} since missing at least one of ${nodes[0]},${loc[nodes[0]]} and ${nodes[1]},${loc[nodes[1]]} and ${test[0]},${loc[test[0]]}`); 
				instr.push(test);
			}
		} else {
			let parts = test[1].split(' from ');
			let delta = parts[0].split(',').map((x)=>parseInt(x));
			if(loc[parts[1]]!==undefined) {
        loc[test[0]] = [loc[parts[1]][0]+delta[0], loc[parts[1]][1]+delta[1]];
        unchanged--;cnt=0;
			} else if(loc[test[0]]!== undefined) {
				loc[parts[1]] = [loc[test[0]][0]-delta[0], loc[test[0]][1]-delta[1]];
        unchanged--;cnt=0;
			} else {
				console.log(`couldn't do ${test} since both ${test[0]},${loc[test[0]]} and ${parts[1]},${loc[parts[1]]}`); 
				instr.push(test);
			}
		}
	}
	answer = loc['SHOVEL'];
  console.log(`The shovel is at ${loc['SHOVEL']} while the rocks are at ${loc['X']}`);
	for(let i=0;i<instr.length;i++) {
		console.log(instr[i]);
	}
	console.log(loc);
	console.log(`X is ${loc['X']}`);
	console.log(`SFF is ${loc['SFF']}`);
	console.log(`QFHS is ${loc['QFHS']}`);
	console.log(`NFWVKN is ${loc['NFWVKN']}`);
});
