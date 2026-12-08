const lineReader = require("line-reader");
const Promise = require('bluebird');

const eachLine = Promise.promisify(lineReader.eachLine);

let filename = process.argv.slice(2)[0] || 'input.txt';

let answer = 0;

let program = [];
let cur = 'r';
let dist = 0;
const col = {r: 0, o: 1, y: 2, g: 3, b: 4, v: 5};

function distance(pos, nextPos) {
	let dis = col[nextPos]-col[pos];
	if(dis<=0) { dis+=6; }
	return dis;
}
	
eachLine(filename, function(line) {
	program = line.split('');
}).then(function(err) {
	program.sort((a,b)=>(col[b]?col[b]:6)-(col[a]?col[a]:6));
	for(let i=0;i<program.length;i++) {
		dist += distance(cur, program[i]);
		cur=program[i];
	}
	answer = dist;
  console.log(answer);
});
