const lineReader = require("line-reader");
const Promise = require('bluebird');

const eachLine = Promise.promisify(lineReader.eachLine);

let filename = process.argv.slice(2)[0] || 'input.txt';

let answer = 0;

let map = [];
let trees = [];
let maxX = 0;
let maxY = 0;

function squareP(a, b) {
  let c = [(a[0]+b[0])/2, (a[1]+b[1])/2];
	let dx = b[0]-c[0];
	let dy = b[1]-c[1];
	let c1 = [c[0]-dy, c[1]+dx];
	let c2 = [c[0]+dy, c[1]-dx];
	if(Number.isInteger(c1[0]) &&
		 Number.isInteger(c1[1]) &&
		 Number.isInteger(c2[0]) &&
		 Number.isInteger(c2[1]) &&
		 c1[0] >= 0 && c1[0]<maxY &&
		 c1[1] >= 0 && c1[1]<maxX &&
		 c2[0] >= 0 && c2[0]<maxY &&
		 c2[1] >= 0 && c2[1]<maxX &&
		 map[c1[0]][c1[1]] === '#' &&
		 map[c2[0]][c2[1]] === '#') {
		//console.log(`We have ${a},${b} giving ${c1}, ${c2}`);
		return 1;
	}
	return 0;
}

eachLine(filename, function(line) {
	map.push(line.split(''));
}).then(function(err) {
	maxX = map[0].length;
	maxY = map.length;
	for(let y=0;y<maxY;y++) {
		for(let x=0;x<maxX;x++) {
			if(map[y][x]==='#') {
				trees.push([y*1.0,x*1.0]);
			}
		}
	}
	for(let i=0;i<trees.length;i++) {
		for(let j=i+1;j<trees.length;j++) {
			answer += squareP(trees[i],trees[j]);
		}
	}
	answer /= 2;
  console.log(answer);
});
