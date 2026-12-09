const lineReader = require("line-reader");
const Promise = require('bluebird');

const eachLine = Promise.promisify(lineReader.eachLine);

let filename = process.argv.slice(2)[0] || 'input.txt';

let answer = 0;
let lights = [];
let nums = [];

function findMaxPathLengths() {
	let p = 1;
	let paths = [];
	let cur = [];
	let lastNum = -1;
	for(let i=0;i<nums.length;i++) {
		if(lights[nums[i]].length===2) {
			cur.push(nums[i]);
			paths[nums[i]] = p;
		}
	}
	while(cur.length>0) {
		let next = [];
		p++;
		for(let i=0;i<cur.length;i++) {
			for(let j=0;j<lights[cur[i]].length;j++) {
				if(paths[lights[cur[i]][j]]===undefined) {
					next.push(lights[cur[i]][j]);
					paths[lights[cur[i]][j]]=p;
					lastNum=lights[cur[i]][j];
				}
			}
		}
		cur=next;
	}
	return lastNum;
}

eachLine(filename, function(line) {
	let sides=line.split("-");
	let rhs = sides[1].split(',').map((x)=>parseInt(x));
	let lhs = parseInt(sides[0]);
  if(lights[lhs]===undefined) {
		lights[lhs]=[];
		nums.push(lhs);
	}
	for(let i=0;i<rhs.length;i++) {
		lights[lhs].push(rhs[i]);
		if(lights[rhs[i]]===undefined) {
			lights[rhs[i]]=[];
			nums.push(rhs[i]);
		}
		lights[rhs[i]].push(lhs);
	}
}).then(function(err) {
	answer = findMaxPathLengths();
  console.log(answer);
});
