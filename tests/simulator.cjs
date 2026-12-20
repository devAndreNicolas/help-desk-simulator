const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const html = fs.readFileSync('index.html','utf8');
const script = html.match(/<script>([\s\S]+?)<\/script>/)[1];
const elements = new Map();
function getElementById(id) {
  if (!elements.has(id)) elements.set(id, {close(){},scrollIntoView(){}});
  return elements.get(id);
}
const ctx = vm.createContext({
  document: {getElementById}, window: {scrollTo(){}}, innerWidth: 380,
  localStorage: {}, setInterval(){}, assert, console
});
vm.runInContext(script, ctx);
vm.runInContext(`
assert.equal(cases.length, 13);
for (let i=0; i<cases.length; i++) {
  for (const wrong of [false,true]) {
    start(i);
    answer();
    [0,1,2,3,4].forEach(k=>ask(k));
    openRow(c[4]);
    s.checked=true;
    if(i===4){
      switchApp(1);
      switchApp(2);
      $('bank').value='X92';
      matchPix();
      assert.ok(s.fixed);
    } else if(!c[10]) s.fixed=true;
    ask(5);
    s.early=true;
    go(2);
    changeRoute(String(wrong?(c[10]+1)%teams.length:c[10]));
    Object.assign(s.form,{title:c[4],body:c[3],tests:c[5],solution:'OK',
      internal:'Conferir',prio:String(+urgent()),bye:'Concluído.'});
    go(1);
    go(2);
    finish();
    assert.equal(log[0].score,wrong?80:100);
    assert.ok(s.result.includes('Destino registrado'));
    assert.equal(JSON.parse(localStorage.plantao1)[0].id,log[0].id);
  }
}
console.log('13 cenários, 26 verificações de desfecho aprovadas.');
`, ctx);
