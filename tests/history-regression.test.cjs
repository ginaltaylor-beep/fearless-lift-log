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
function start(storage,removeMonthlyExercises=[]){
 const elements=new Map();
 const document={
  addEventListener(){},
  getElementById(id){if(!elements.has(id))elements.set(id,{classList:{toggle(){},add(){},remove(){}},addEventListener(){},innerHTML:'',textContent:'',value:'',scrollTop:0,open:false,showModal(){this.open=true},close(){this.open=false}});return elements.get(id)},
  querySelectorAll(){return []}
 };
 const ctx=vm.createContext({window:{addEventListener(){}},document,navigator:{},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},console,alert(){},confirm(){return true},requestAnimationFrame(){}});
 vm.runInContext(program,ctx);
 for(const id of removeMonthlyExercises)vm.runInContext('delete window.FEARLESS_PROGRAM.exercises['+JSON.stringify(id)+']',ctx);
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

test('complete history displays every saved set newest workout first without merging distinct variants',()=>{
 const identical=[set(120,6),set(120,6)];
 const history=[
  workout('a','2026-12-05',{barbell_back_squat:[{weight:'105',reps:'8',difficulty:'M+',setup:'Control <tempo>',notes:'Keep steady',techniqueFocus:true}]}),
  workout('b','2026-12-12',{back_squat:identical,barbell_back_squat:identical}),
  workout('c','2026-12-19',{barbell_back_squat:[set(130,5)],back_squat:[set(140,4)]}),
  workout('d','2026-12-26',{back_squat:[blank]}),
  workout('e','2026-12-27',{goblet_squat:[set(45,8)]})
 ];
 history[0].notes='Warm-up notes <script>';
 const a=launch({history});const before=a.storage.get(dbKey);
 const sessions=a.json('exerciseHistorySessions("barbell back squat")');
 assert.deepEqual(sessions.map(s=>s.workout.id),['d','c','b','a']);
 assert.deepEqual(sessions.map(s=>s.rows.length),[0,2,2,1]);
 assert.deepEqual(sessions[1].rows.map(r=>r.set.weight),['130','140']);
 const html=a.run('exerciseHistoryDetailsHtml(exerciseHistorySessions("barbell back squat"))');
 assert.match(html,/Dec 26, 2026/);assert.match(html,/No set details saved/);
 assert.match(html,/M\+/);assert.match(html,/Control &lt;tempo&gt;/);
 assert.match(html,/Keep steady/);assert.match(html,/Technique focus/);
 assert.match(html,/Warm-up notes &lt;script&gt;/);assert.doesNotMatch(html,/<script>/);
 assert.match(html,/140 lb × 4/);
 assert.equal(a.storage.get(dbKey),before);
 assert.deepEqual(a.json('db.history'),history);
});

test('index opens history without clearing the search or changing the underlying app',()=>{
 const a=launch({history:[workout('a','2026-12-05',{barbell_back_squat:[set(120,5)]})]});
 a.run('openExerciseIndex()');
 const index=a.document.getElementById('app').innerHTML;
 const input=a.document.getElementById('exerciseIndexSearch');input.value='squat';
 assert.match(index,/data-history-key="barbell back squat"/);
 assert.match(index,/aria-label="View Barbell Back Squat history"/);
 const before=a.storage.get(dbKey);
 a.run('openExerciseHistory("barbell back squat","Barbell Back Squat")');
 const dlg=a.document.getElementById('exerciseHistoryDialog');
 assert.equal(dlg.open,true);
 assert.match(a.document.getElementById('exerciseHistoryBody').innerHTML,/120 lb/);
 assert.equal(a.document.getElementById('exerciseHistoryTitle').textContent,'Barbell Back Squat');
 a.run('closeExerciseHistory()');
 assert.equal(dlg.open,false);
 assert.equal(input.value,'squat');
 assert.equal(a.document.getElementById('app').innerHTML,index);
 assert.equal(a.storage.get(dbKey),before);
});

test('active workout history is read-only and excludes the active workout and future performances',()=>{
 const history=[
  workout('prev','2026-12-05',{barbell_back_squat:[set(110,5)]}),
  workout('editing','2026-12-12',{barbell_back_squat:[set(130,5)]}),
  workout('future','2026-12-19',{barbell_back_squat:[set(150,5)]})
 ];
 const a=launch({history});
 a.run('view.workout=JSON.parse(JSON.stringify(db.history[1]));view.workout.data.back_squat=[{weight:"125",reps:"6",difficulty:"M",setup:"unsaved draft"}];view.day="Thursday";view.screen="workout";view.editingId="editing"');
 const before=a.json('view.workout'),disk=a.storage.get(dbKey);
 assert.match(a.run('exerciseHtml("back_squat")'),/data-exercise-id="back_squat"/);
 assert.match(a.run('exerciseHistoryTrigger("back_squat","Back Squat")'),/openWorkoutExerciseHistory/);
 a.run('openWorkoutExerciseHistory("back_squat")');
 const html=a.document.getElementById('exerciseHistoryBody').innerHTML;
 assert.match(html,/110 lb/);assert.doesNotMatch(html,/125 lb|130 lb|150 lb|unsaved draft/);
 a.run('closeExerciseHistory()');
 assert.deepEqual(a.json('view.workout'),before);
 assert.equal(a.storage.get(dbKey),disk);
 assert.deepEqual(a.json('db.history'),history);
});

test('detailed history retains bands, drop weights, carries, times, technique and cardio notes',()=>{
 const a=launch();
 const render=(s)=>a.run('exerciseHistoryDetailsHtml([{workout:{id:"x",date:"2026-12-05",day:"Thursday"},rows:[{id:"back_squat",set:'+JSON.stringify(s)+'}]}])');
 assert.match(render({weight1:'35',weight2:'20',reps:'8',difficulty:'H+'}),/35 lb → 20 lb/);
 assert.match(render({farmer_weight:'30',waiter_weight:'17.5',difficulty:'M'}),/Farmer: 30 lb · Waiter: 17.5 lb/);
 assert.match(render({weight:'30',reps:'8',difficulty:'M'}),/>Medium<\/td>/);
 assert.match(render({bands:['Blue','Green'],fullReps:'3',kneeReps:'8',hookHeight:'5'}),/Bands: Blue \+ Green/);
 assert.match(render({bands:['Blue','Green'],fullReps:'3',kneeReps:'8',hookHeight:'5'}),/3 full · 8 knee/);
 assert.match(render({seconds:'30',variation:'Seated',boxHeight:'18',holdSeconds:'3',notes:'Slow',techniqueFocus:true}),/Time \(sec\):<\/span> 30/);
 const html=render({speed:'3.5',distance:'0.5',notes:'Incline',difficulty:'E/M'});
 assert.match(html,/Speed:<\/span> 3.5/);
 assert.match(html,/Notes:<\/span> Incline/);
 assert.match(html,/E\/M/);
});

test('current programming has no barbell entries in dumbbell stations and counts paired dumbbells',()=>{
 const a=launch();
 const rows=a.json('Object.entries(programs).flatMap(([day,p])=>[3,4].flatMap(station=>(p.stations[station]?.exercises||[]).map(id=>({day,station,id,ex:exerciseDefinition(id)}))))');
 for(const {day,station,id,ex} of rows){
  const context=`${day} station ${station}: ${id}`;
  assert.doesNotMatch(`${ex.name} ${ex.equipment}`,/\bbarbell\b|\bBB\b/i,context);
  // Single-implement goblet/overhead lifts, free bodyweight/bands, kettlebells,
  // custom carry and loading-variation forms are not two-dumbbell weight sets.
  if(['weight','weightBox'].includes(ex.kind)&&/\bdumbbells\b/i.test(ex.equipment)&&!/(?:one|single) dumbbell/i.test(ex.label)){
   assert.equal(ex.multiplier,2,context);
   assert.match(ex.label,/each hand/i,context);
  }
 }
});

test('paired close-grip bench and squat-to-press plus total lunges count both dumbbells exactly once',()=>{
 const a=launch();
 assert.equal(a.run('exerciseDefinition("close_grip_bench_press").multiplier'),2);
 assert.equal(a.run('exerciseDefinition("squat_to_press").multiplier'),2);
 assert.equal(a.run('sideMultiplier(exerciseDefinition("walking_lunges"))'),1);
 assert.equal(a.run('totalVolume({data:{close_grip_bench_press:[{weight:20,reps:7},{weight:30,reps:6}]}})'),640);
 assert.equal(a.run('totalVolume({data:{walking_lunges:[{weight:15,reps:20}]}})'),600);
 assert.equal(a.run('totalVolume({data:{squat_to_press:[{weight:20,reps:6}]}})'),240);
 assert.equal(a.run('totalVolume({data:{goblet_squat:[{weight:20,reps:6}]}})'),120);
 a.run('view.workout=newWorkout("Thursday");view.day="Thursday";view.screen="workout"');
 assert.match(a.run('exerciseHtml("walking_lunges")'),/20 total \(10 down \+ 10 back\)/);
 assert.match(a.run('exerciseHtml("walking_lunges")'),/Reps \(total lunges\)/);
 assert.match(a.run('exerciseHtml("close_grip_bench_press")'),/Weight \(each hand\)/);
});

test('corrected weight definitions persist outside the current monthly programming',()=>{
 const ids=['close_grip_bench_press','walking_lunges','squat_to_press'];
 const a=start(new Map([[dbKey,JSON.stringify({history:[]})],['fearlessLiftLog_v02_migrated','1']]),ids);
 for(const id of ids){
  assert.equal(a.run(`exerciseDefinition(${JSON.stringify(id)}).multiplier`),2);
  assert.match(a.run(`exerciseDefinition(${JSON.stringify(id)}).label`),/each hand/i);
 }
 assert.equal(a.run('sideMultiplier(exerciseDefinition("walking_lunges"))'),1);
});

test('replaying a past workout recalculates its displayed volume without changing saved reps, weights, or summary',()=>{
 const w=workout('a','2026-12-05',{close_grip_bench_press:[set(20,6)],walking_lunges:[set(15,10)],squat_to_press:[set(20,5)]});
 w.finishSummary={volume:620,sets:3,exercises:3,duration:10,highlights:['Completed'],edited:false};
 const a=launch({history:[w]});const before=a.storage.get(dbKey);
 a.run('replayLastFinish()');
 assert.equal(a.run('view.summary.volume'),740);
 assert.match(a.document.getElementById('app').innerHTML,/740 pounds/);
 assert.deepEqual(a.json('db.history'),[w]);
 assert.equal(a.storage.get(dbKey),before);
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
  a.run('openExerciseIndex();openExerciseHistory("barbell deadlift","Barbell Deadlift");closeExerciseHistory();goHome();openDay("Thursday");openWorkoutExerciseHistory("back_squat");closeExerciseHistory();goHome();render()');
  assert.deepEqual(a.json('db.history'),initial.history);
  assert.deepEqual(start(a.storage).json('db.history'),initial.history);
 });
}
