const lineReader = require("line-reader");
const Promise = require('bluebird');
const { init } = require('z3-solver');


const points = new Map();

const eachLine = Promise.promisify(lineReader.eachLine);

let filename = process.argv.slice(2)[0] || 'input.txt';

let answer = 0;

let instr = [];
let loc = [];
let locLab = [];

eachLine(filename, function(line) {
	let inp = line.split(' is ');
	if(inp[1][0]==='a') {
		loc[inp[0]] = inp[1].split('at ')[1].split(',').map((x)=>parseInt(x));
		locLab.push(inp[0]);
	} else {
		instr.push([inp[0],inp[1]]);
	}
}).then(async function(err) {
	const { Context } = await init();
	const { Real, Solver } = new Context("main");
	const solver = new Solver();
	
	function getPoint(label) {
		if (!points.has(label)) {
			points.set(label, {
				x: Real.const(`${label}_x`),
				y: Real.const(`${label}_y`),
			});
		}
		return points.get(label);
	}

	for(let i=0; i<locLab.length; i++) {
		const point = getPoint(locLab[i]);
		solver.add(point.x.eq(loc[locLab[i]][0]));
		solver.add(point.y.eq(loc[locLab[i]][1]));
	}
	for(let i=0; i<instr.length; i++) {
		if(instr[i][1][0]==='b') {
			let endpoints = instr[i][1].split('between ')[1].split(' and ');
			const mid = getPoint(instr[i][0]);
			const enda = getPoint(endpoints[0]);
			const endb = getPoint(endpoints[1]);
			solver.add(mid.x.mul(2).eq(enda.x.add(endb.x)));
			solver.add(mid.y.mul(2).eq(enda.y.add(endb.y)));
		} else {
			let delta = instr[i][1].split(' from ')[0].split(",").map((x)=>parseInt(x));
			let ref = instr[i][1].split(' from ')[1];
			const point = getPoint(instr[i][0]);
			const refPnt = getPoint(ref);
			solver.add(point.x.eq(refPnt.x.add(delta[0])));
			solver.add(point.y.eq(refPnt.y.add(delta[1])));
		}
	}
	const status = await solver.check();
	if (status !== "sat") {
		throw new Error(`Solver returned ${status}`);
	}
	const model = solver.model();
	const shovel = getPoint("SHOVEL");
	const answerX = getPoint("X");

	function evalReal(expr) {
		const val = model.eval(expr, true).toString().trim();
		if (val.includes("/")) {
			const [num, den] = val.split("/").map(Number);
			return num / den;
		}
		return Number(val);
	}

	const shovX = Math.round(evalReal(shovel.x));
	const shovY = Math.round(evalReal(shovel.y));
	const xX = Math.round(evalReal(answerX.x));
	const xY = Math.round(evalReal(answerX.y));
	console.log(`SHOVEL is ${shovX},${shovY}`);
	console.log(`X is ${xX},${xY}`);
});
