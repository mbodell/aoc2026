const lineReader = require("line-reader");
const Promise = require('bluebird');

const eachLine = Promise.promisify(lineReader.eachLine);

let filename = process.argv.slice(2)[0] || 'input.txt';

let answer = 0;
let nums = [];
let cand = [];

eachLine(filename, function(line) {
	let num = parseInt(line);
	if(nums[num]>=0) {
		nums[num]++;
	} else {
		cand.push(num);
		nums[num] = 1;
	}
}).then(function(err) {
	cand.sort((a,b)=>nums[a]-nums[b]);
	answer = cand[0]*cand[1]*cand[2];
  console.log(answer);
});
