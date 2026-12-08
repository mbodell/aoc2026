const lineReader = require("line-reader");
const Promise = require('bluebird');

const eachLine = Promise.promisify(lineReader.eachLine);

let filename = process.argv.slice(2)[0] || 'input.txt';

let answer = 0;

let map = [];
eachLine(filename, function(line) {
	map.push(line.split(''));
}).then(function(err) {
	let maxX = map[0].length;
	let maxY = map.length;
	for(let y=0;y<maxY;y++) {
		for(let x=0;x<maxX;x++) {
			if(map[y][x]==='#') {
				for(let l=1;(y+l)<maxY&&(x+l)<maxX;l++) {
					if(map[y+l][x]==='#' &&
						map[y][x+l]==='#' &&
						map[y+l][x+l]==='#') {
						answer++;
					}
				}
			}
		}
	}
  console.log(answer);
});
