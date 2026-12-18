import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
function session(){
 const html=fs.readFileSync('docs/index.html','utf8');
 const code=html.split('<script>')[1].split('</script>')[0];
 const fields={},data={};
 function node(id){
  return fields[id]??={value:id==='limit'?'17':'',style:{},textContent:'',addEventListener(){},showModal(){this.open=true},close(){this.open=false},focus(){},pause(){}}
 }
 const context=vm.createContext({cancelAnimationFrame(){},document:{getElementById:node,querySelectorAll:()=>[],querySelector:node,addEventListener(){}},window:{scrollTo(){}},structuredClone,localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=v},confirm:()=>true});
 const run=source=>vm.runInContext(source,context);
 run(code);
 return run
}
test('CyberCase · del escritorio al informe final',()=>{
 const run=session();run("go('desk')");
 for(let i=0;i<7;i++){
  run(`picked=cases[${i}].key;action=cases[${i}].correct;commit();commit()`);
  assert.equal(run('state.log.length'),i+1);run(i===6?"go('end')":"go('desk')")
 }
 assert.match(run("el('story').innerHTML"),/70 \/ 70/);
 run('restart()');assert.equal(run('state.log.length'),0)
});