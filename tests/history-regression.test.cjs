const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname,'..');
const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
const app = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
const program = fs.readFileSync(path.join(root,'program.js'),'utf8');
const set = (weight,reps=5)=>({weight:String(weight),reps:String(reps),difficulty:'',setup:'',techniqueFocus:false});
const blank = {weight:'',reps:'',difficulty:'',setup:'',techniqueFocus:false};
const workout = (id,date,data,day='Thursday')=>({id,date,day,data,program:'December 2026',title:'Test',finishedAt:date+'T12:00:00',completed:{1:true,2:true,3:true,4:true},stationOrder:[1,2,3,4],startStation:1});
const dbKey='fearlessLiftLog_v02';
function launch(initial={}){
 const storage=new Map([[dbKey,JSON.stringify(initial)],['fearlessLiftLog_v02_migrated','1']]);
 return start(storage);
}
function start(storage){
 const elements=new Map();
 const document={
  addEventListener(){},
  getElementById(id){if(!elements.has(id))elements.set(id,{classList:{toggle(){},add(){},remove(){}},addEventListener(){},innerHTML:'',textContent:'',value:''});return elements.get(id)},
  querySelectorAll(){return []}
 };
 const ctx=vm.createContext({window:{addEventListener(){}},document,navigator:{},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},console,alert(){},confirm(){return true},requestAnimationFrame(){}});
 vm.runInContext(program,ctx);
 vm.runInContext(app,ctx);
 const run=code=>vm.runInContext(code,ctx);
 const json=code=>JSON.parse(run('JSON.stringify('+code+')'));
 return {run,json,storage,document};
}

test('rendering and reloading never overwrite saved back squat sets',()=>{
 const entries=[set(110),set(120),set(140)];
 const history=[workout('a','2026-12-24',{barbell_back_squat:[blank],back_squat:entries})];
 const a=launch({version:'15.1',history});
 a.run("render();openExerciseIndex();goHome();render()");
 assert.deepEqual(a.json('db.history'),history);
 assert.deepEqual(start(a.storage).json('db.history'),history);
 assert.equal(a.json('mostRecentExerciseRecord("back_squat").data').at(-1).weight,'140');
});

test('latest populated performance beats a newer blank entry; retains all sets newest first',()=>{
 const history=[workout('a','2026-12-17',{barbell_back_squat:[set(110),set(120),set(140)]}),workout('b','2026-12-24',{back_squat:[blank]})];
 const a=launch({history});
 const summary=a.run('lastExerciseSummary("back_squat")');
 assert.match(summary,/Dec 17, 2026/);
 assert.match(summary,/140 lb.*120 lb.*110 lb/);
 assert.equal(a.json('mostRecentExerciseRecord("back_squat").data').length,3);
});

test('resume legacy squat draft, retain distinct populated sets, then save and reload',()=>{
 const a=launch({history:[],drafts:{}});
 a.run('view.workout=newWorkout("Thursday");view.day="Thursday";view.screen="workout";view.workout.data.barbell_back_squat=[{weight:"110",reps:"5"}];view.workout.data.back_squat=[{weight:"120",reps:"5"},{weight:"140",reps:"5"}];saveDraft()');
 a.run('goHome();openDay("Thursday")');
 assert.deepEqual(a.json('view.workout.data.back_squat.map(s=>s.weight)'),['110','120','140']);
 a.run('view.workout.completed={1:true,2:true,3:true,4:true};finishWorkout()');
 const history=a.json('db.history');
 assert.deepEqual(history[0].data.back_squat.map(s=>s.weight),['110','120','140']);
 assert.deepEqual(start(a.storage).json('db.history'),history);
});

test('index combines conventional and historically identified barbell deadlifts but keeps other variations separate',()=>{
 const history=[
  workout('a','2026-04-29',{deadlift:[set(160,4)]},'Wednesday'),
  workout('b','2026-12-14',{barbell_deadlift:[set(150,6),set(160,6),set(180,4)],conventional_deadlift:[set(180,4)]},'Monday'),
  workout('c','2026-12-15',{hex_bar_deadlift:[set(200)],dumbbell_deadlift:[set(65)],barbell_romanian_deadlift:[set(110)]},'Tuesday'),
  workout('d','2026-12-21',{barbell_deadlift:[blank]},'Monday')
 ];
 const a=launch({history});
 const rows=a.json('exerciseIndexRows()');
 const deadlift=rows.find(r=>r.key==='barbell deadlift');
 assert.equal(deadlift.best,180);assert.equal(deadlift.repsAtBest,4);assert.equal(deadlift.bestDate,'2026-12-14');assert.equal(deadlift.workouts,2);
 assert.equal(rows.find(r=>r.key==='hex bar deadlift').best,200);
 assert.equal(rows.find(r=>r.key==='dumbbell deadlift').best,65);
 assert.equal(rows.find(r=>r.key==='barbell romanian deadlift').best,110);
 assert.match(a.run('lastExerciseSummary("barbell_deadlift")'),/180 lb/);
 assert.equal(a.run('historicalMax("barbell_deadlift",db.history[0],db.history[1])'),160);
 a.run('openExerciseIndex()');
 const page=a.document.getElementById('app').innerHTML;
 assert.match(page,/type="search"/);
 assert.match(page,/Best recorded weight: 180 lb × 4 · Dec 14, 2026/);
});

test('import collision does not overwrite populated sets and source history is unchanged',()=>{
 const a=launch();
 const data=a.json('remapExerciseData({barbell_back_squat:[{weight:"140",reps:"5"}],backSquat:[{weight:"120",reps:"5"}],back_squat:[{weight:"110",reps:"5"}]})');
 assert.deepEqual(data.barbell_back_squat.map(s=>s.weight),['140','120']);
 assert.deepEqual(data.back_squat.map(s=>s.weight),['110']);
});

test('index search updates matching rows in place',()=>{
 const a=launch();
 const rows=[
  {dataset:{exerciseSearch:'barbell back squat'},hidden:false},
  {dataset:{exerciseSearch:'barbell deadlift conventional deadlift'},hidden:false},
  {dataset:{exerciseSearch:'hex bar deadlift'},hidden:false}
 ];
 a.document.querySelectorAll=()=>rows;
 const input=a.document.getElementById('exerciseIndexSearch');
 input.value='deadlift';a.run('filterExerciseIndex()');
 assert.deepEqual(rows.map(r=>r.hidden),[true,false,false]);
 assert.equal(a.document.getElementById('exerciseIndexCount').textContent,'2 of 3 exercises');
 input.value='back squat';a.run('filterExerciseIndex()');
 assert.deepEqual(rows.map(r=>r.hidden),[false,true,true]);
 input.value='zzz';a.run('filterExerciseIndex()');
 assert.equal(a.document.getElementById('exerciseIndexEmpty').hidden,false);
 input.value='';a.run('filterExerciseIndex()');
 assert.deepEqual(rows.map(r=>r.hidden),[false,false,false]);
});

if(process.env.FEARLESS_LOCAL_BACKUP){
 test('optional read-only real backup regression: history round-trips unchanged',()=>{
  const initial=JSON.parse(fs.readFileSync(process.env.FEARLESS_LOCAL_BACKUP,'utf8'));
  const a=launch(initial);
  const rows=a.json('exerciseIndexRows()');
  const deadlift=rows.find(r=>r.key==='barbell deadlift');
  assert.ok(deadlift);
  console.log('Backup workouts:',initial.history.length,'Barbell deadlift:',deadlift.best,deadlift.repsAtBest,deadlift.bestDate);
  console.log('Back squat last performed:',a.run('lastExerciseSummary("back_squat")'));
  a.run('openExerciseIndex();goHome();openDay("Thursday");goHome();render()');
  assert.deepEqual(a.json('db.history'),initial.history);
  assert.deepEqual(start(a.storage).json('db.history'),initial.history);
 });
}
