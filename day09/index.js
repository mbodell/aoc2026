const lineReader = require("line-reader");
const Promise = require('bluebird');

const eachLine = Promise.promisify(lineReader.eachLine);

let filename = process.argv.slice(2)[0] || 'input.txt';

let answer = 0;

const costMap = {'|': 2, '-': 3, 'F': 5, '7': 7, 'L': 11, 'J': 13, '.': 0, '#': 0};

let board = [];
function fillBoard() {
	let unchanged=false;
	while(!unchanged) {
		let changed=0;
		for(let y=0;y<board.length;y++) {
			for(let x=0;x<board.length;x++) {
				if(board[y][x]==='.') {
					let n=false,s=false,w=false,e=false;
					let block=0;
					if(y===0||board[y-1][x]==='#'||board[y-1][x]==='-'||board[y-1][x]==='L'||board[y-1][x]==='J') {
						n=true;
						block++;
					}
					if(y+1===board.length||board[y+1][x]==='#'||board[y+1][x]==='-'||board[y+1][x]==='F'||board[y+1][x]==='7') {
						s=true;
						block++;
					}
					if(x===0||board[y][x-1]==='#'||board[y][x-1]==='|'||board[y][x-1]==='7'||board[y][x-1]==='J') {
						w=true;
						block++;
					}
					if(x+1===board[y].length||board[y][x+1]==='#'||board[y][x+1]==='|'||board[y][x+1]==='F'||board[y][x+1]==='L') {
						e=true;
						block++;
					}
					if(block===2) {
						changed++;
						if(n) {
							if(s) {
								board[y][x] = '-';
							} else if(w) {
								board[y][x] = 'F';
							} else {
								board[y][x] = '7';
							}
						} else if(s) {
							if(e) {
								board[y][x] = 'J';
							} else {
								board[y][x] = 'L';
							}
						} else {
							board[y][x] = '|';
						}
					}
					n=false,s=false,w=false,e=false;
					let connect=0;
					if(y!==0&&(board[y-1][x]==='|'||board[y-1][x]==='F'||board[y-1][x]==='7')) {
						n = true;
						connect++;
					}
					if(y+1!==board.length&&(board[y+1][x]==='|'||board[y+1][x]==='L'||board[y+1][x]==='J')) {
						s = true;
						connect++;
					}
					if(x!==0&&(board[y][x-1]==='-'||board[y][x-1]==='F'||board[y][x-1]==='L')) {
						w = true;
						connect++;
					}
					if(x+1!==board[y].length&&(board[y][x+1]==='-'||board[y][x+1]==='7'||board[y][x+1]==='J')) {
						e = true;
						connect++;
					}
					if(connect===2) {
						changed++;
						if(n) {
							if(s) {
								board[y][x] = '|';
							} else if (w) {
								board[y][x] = 'J';
							} else {
								board[y][x] = 'L';
							}
						} else if(s) {
							if(e) {
								board[y][x] = 'F';
							} else {
								board[y][x] = '7';
							}
						} else {
							board[y][x] = '-';
						}
					}
				}
			}
		}
		if(changed===0) {
			unchanged=true;
		}
	}
}

function calculateCost() {
	let cost = 0;
	for(let y=0;y<board.length;y++) {
		for(let x=0;x<board[y].length;x++) {
			cost += (1 + y + x*1000)*costMap[board[y][x]];
		}
	}
	return cost;
}

eachLine(filename, function(line) {
	board.push(line.split(""));
}).then(function(err) {
	fillBoard();
	answer = calculateCost();
  console.log(answer);
});
