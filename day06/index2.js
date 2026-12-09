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
	console.log(`The corners are ${cur}`);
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

function findPathBetween(target,node) {
	let p=0;
	let paths = [];
	let cur = [];
	paths[node]=p;
	cur.push(node);
	let found=false;
	while(!found && cur.length>0) {
		let next = [];
		p++;
		for(let i=0;i<cur.length;i++) {
			for(let j=0;j<lights[cur[i]].length;j++) {
				if(paths[lights[cur[i]][j]]===undefined) {
					next.push(lights[cur[i]][j]);
					paths[lights[cur[i]][j]]=p;
					lastNum=lights[cur[i]][j];
				}
				if(lights[cur[i]][j]===target) {
					found=true;
				}
			}
		}
		cur=next;
	}
	return paths[target];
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
	let d1 = findPathBetween(2026,1);
	let d2 = findPathBetween(2026,2);
	let d3 = findPathBetween(2026,3);
	console.log(`d1 is ${d1}`);
	console.log(`d2 is ${d2}`);
	console.log(`d3 is ${d3}`);
	let d703b1 = findPathBetween(703,1);
	let d703b2 = findPathBetween(703,2);
	let d703b3 = findPathBetween(703,3);
	let d703b2026 = findPathBetween(703,2026);
	console.log(`d703b1 is ${d703b1}`);
	console.log(`d703b2 is ${d703b2}`);
	console.log(`d703b3 is ${d703b3}`);
	console.log(`d703b2026 is ${d703b2026}`);
	let d392b1 = findPathBetween(392,1);
	console.log(`d392b1 is ${d392b1}`);
	let d392b2 = findPathBetween(392,2);
	console.log(`d392b2 is ${d392b2}`);
	let d392b3 = findPathBetween(392,3);
	console.log(`d392b3 is ${d392b3}`);
	let d392b2026 = findPathBetween(392,2026);
	console.log(`d392b2026 is ${d392b2026}`);
	answer = findMaxPathLengths();
  console.log(answer);
});
