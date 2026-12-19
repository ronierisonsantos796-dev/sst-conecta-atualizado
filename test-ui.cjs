process.chdir(__dirname);const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const storage=()=>{const m=new Map;return {getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}};
class El{constructor(){this.innerHTML='';this.textContent='';this.hidden=false;this.style={};this.classList={remove(){},toggle(){}};this.open=false;this.children=[];this.value='';this.el=new Map}querySelector(s){if(!this.el.has(s))this.el.set(s,new El);return this.el.get(s)}addEventListener(){}focus(){}showModal(){this.open=true}close(){this.open=false}append(...x){this.children.push(...x)}replaceChildren(){this.children=[]}}
const elements=new Map();const document={querySelector:s=>{if(!elements.has(s))elements.set(s,new El);return elements.get(s)},addEventListener(){},createElement:()=>new El,createTextNode:x=>x,hidden:false};
const window={scrollTo(){}};const ctx=vm.createContext({document,localStorage:storage(),sessionStorage:storage(),window,structuredClone,crypto:require('node:crypto').webcrypto,URL,URLSearchParams,Blob,FormData:class{constructor(form){this.form=form}get(name){return this.form.fields[name]??null}},setTimeout,clearTimeout,setInterval,clearInterval,console,location:{protocol:'file:',search:''}});
const run=s=>vm.runInContext(s,ctx);
(async()=>{
run(fs.readFileSync('bundle-v6_3.js','utf8'));assert(window.sstReady);
assert.equal(run("GROUPS.reduce((n,g)=>n+data[g].length,0)"),0);
const form=elements.get('#login-form');
const selectRole=form.querySelector('[name=role]'),selectMode=form.querySelector('[name=mode]'),pinField=form.querySelector('[name=access]'),wrap=elements.get('#access-wrap');
selectMode.value='local';selectRole.value='CEO';run('updateLoginMode()');assert.equal(wrap.hidden,false);assert.equal(pinField.required,true);assert.equal(pinField.maxLength,3);
pinField.value='123';selectRole.value='RH';run('updateLoginMode()');assert.equal(pinField.value,'');assert.equal(wrap.hidden,false);
selectRole.value='Colaborador';run('updateLoginMode()');assert.equal(wrap.hidden,true);assert.equal(pinField.required,false);
selectMode.value='shared';run('updateLoginMode()');assert.equal(wrap.hidden,true);assert.equal(pinField.required,false);selectRole.value='CEO';run('updateLoginMode()');assert.equal(wrap.hidden,false);assert.equal(pinField.required,true);assert.equal(pinField.maxLength,3);assert.equal(pinField.type,'text');assert.equal(pinField.inputMode,'numeric');
selectMode.value='local';run('updateLoginMode()');
const attempt=async(role,access,mode='local')=>{form.fields={name:'Teste',role,mode,access};selectRole.value=role;selectMode.value=mode;ctx.formEvent={preventDefault(){},target:form};await run('enterLogin(formEvent)')};
for(const [role,correct] of [['CEO','123'],['RH','456'],['Profissional de SST','789']]){
 for(const invalid of ['', '000', ...['123','456','789'].filter(p=>p!==correct)]){
   await attempt(role,invalid);assert.equal(run('user'),null);assert(elements.get('#login-error').textContent.includes('Chave incorreta'));
 }
 await attempt(role,correct);assert.equal(run('user.role'),role);assert.equal(pinField.value,'');run('setProfile(null)');
}
await attempt('Colaborador','');assert.equal(run('user.role'),'Colaborador');run('setProfile(null)');
await attempt('Desconhecido','123');assert.equal(run('user'),null);
await attempt('CEO','123','invalido');assert.equal(run('user'),null);
assert.equal(run("localAuthorized('CEO','123')"),true);assert.equal(run("localAuthorized('CEO','789')"),false);
ctx.AbortSignal=AbortSignal;
ctx.fetch=async(_u,o)=>{const body=JSON.parse(o.body);const ok=body.role==='Colaborador'?body.code==='':body.code===({'CEO':'123','RH':'456','Profissional de SST':'789'})[body.role];return {ok,json:async()=>ok?{data:{}}:{error:'Código de acesso incorreto para este perfil.'}}};
await attempt('Colaborador','','shared');assert.equal(run('user.role'),'Colaborador');assert(run('sharedMode'));assert.equal(run('aiEnabled'),false);run('setProfile(null)');
await attempt('CEO','456','shared');assert.equal(run('user'),null);
await attempt('CEO','123','shared');assert.equal(run('user.role'),'CEO');assert(run('sharedMode'));run('setProfile(null)');
await attempt('RH','456','shared');assert.equal(run('user.role'),'RH');assert(run('aiEnabled'));run('setProfile(null)');


run("setProfile({name:'Rony',role:'Profissional de SST'})");
for(const p of ['dashboard','risks','incidents','confidential','wellbeing','psych','reports','library','game','epis','trainings']){run("go('"+p+"')");assert(elements.get('#content').innerHTML.length>250,p)}
assert.equal(run('NRS.length'),38);assert.equal(run('Object.keys(NR_DETAILS).length'),38);
for(let i=1;i<=38;i++){const r=run("answerLocal('NR-"+i+"').text");assert(r.includes('Finalidade e aplicação')&&r.includes('Exemplo prático')&&r.includes('NR-'+i))}
assert(run("answerLocal('NR-27').text").includes('REVOGADA'));
assert(run("answerLocal('qual NR fala sobre EPI?').text").includes('NR-6'));
assert(run("makeQR('https://example.netlify.app/?setor=Produ%C3%A7%C3%A3o').getModuleCount()")>20);
await run("persist(()=>{data.risks.push({id:'r',description:'Situação fictícia',sector:'Produção',category:'Acidente',priority:'Alta',status:'Aberto',date:'19/12/2026'});addHistory('risks','r','Cadastro')})");
assert.equal(run("activeMetrics().riskPriority[0][1]"),1);assert(!run("allowed('matrix')||allowed('map')||allowed('inspections')"));assert.equal(run("historyFor('risks','r').length"),1);assert(run("reportAnalytics()").includes('Gráficos')||run("reportAnalytics()").includes('Volume por módulo'));assert(!run("reportAnalytics()").includes('Inspeções'));
await run("persist(()=>data.epis.push({id:'e',item:'Luva',ca:'123-demo',type:'Entrada',quantity:'5',date:'19/12/2026'}))");assert.equal(run('stockRows()[0].total'),5);
assert(run("biRows().some(r=>r[0]==='r'&&r[6]==='Alta')"));
await run("persist(()=>data.confidential.push({id:'private',date:'19/12/2026',category:'Outro',description:'PRIVADO_TESTE',status:'Recebido'}))");
run("go('confidential')");assert(elements.get('#content').innerHTML.includes('PRIVADO_TESTE'));
run("setProfile({name:'CEO',role:'CEO'})");assert(run("allowed('reports')"));assert.equal(run('page'),'reports');assert.equal(run('navs.filter(n=>allowed(n[0])).length'),1);assert(elements.get('#chat-launch').hidden);assert(elements.get('#notifications').hidden);assert.equal(run('data.confidential.length'),1);run('viewExecChannel()');assert(elements.get('#dialog-body').innerHTML.includes('PRIVADO_TESTE'));run('dialog.close()');assert.equal(run('activeMetrics().channel.total'),1);assert(!elements.get('#content').innerHTML.includes('PRIVADO_TESTE'));run("go('confidential')");assert.equal(run('page'),'reports');assert(!run("allowed('actions')"));assert(!run("allowed('library')"));assert(!run("allowed('dashboard')"));assert(!run("allowed('game')"));run('startGame()');assert.equal(run('gameState'),null);assert(!run("canWrite('risks')"));assert(run("isGeneral()"));
run("setProfile({name:'RH',role:'RH'})");assert(!run("allowed('reports')"));assert(run("allowed('wellbeing')")&&run("allowed('psych')"));assert(!run("allowed('risks')"));assert(!run("isGeneral()"));run("go('confidential')");assert(elements.get('#content').innerHTML.includes('PRIVADO_TESTE'));
run("setProfile({name:'Colab',role:'Colaborador'})");assert(!run("allowed('reports')")&&!run("allowed('matrix')"));assert(run("canWrite('risks')"));assert(!run("isManager()"));assert(run("allowed('game')"));run("go('confidential')");assert(!elements.get('#content').innerHTML.includes('PRIVADO_TESTE'));
assert.equal(run('GAME_BANK.length'),15);
assert.equal(run('gameState'),null);
run('startGame()');assert.equal(run('page'),'game');assert.equal(run('gameState.round.length'),10);
assert.equal(run('new Set(gameState.round.map(q=>q.title)).size'),10);
run('nextGame()');assert.equal(run('gameState.index'),0);
const before=run('JSON.stringify(data)');
for(let n=0;n<10;n++){
 run('answerGame(gameState.round[gameState.index].options.findIndex(o=>o.isCorrect))');
 run('answerGame(gameState.round[gameState.index].options.findIndex(o=>o.isCorrect))');
 assert.equal(run('gameState.score'),(n+1)*100);
 run('nextGame()');
}
assert(run('gameState.finished'));assert.equal(run('gameState.best'),10);assert(elements.get('#content').innerHTML.includes('100%'));assert(elements.get('#content').innerHTML.includes('Revisão da missão'));
assert.equal(run('JSON.stringify(data)'),before);run('startGame()');assert.equal(run('gameState.score'),0);
run('answerGame(gameState.round[0].options.findIndex(o=>!o.isCorrect))');assert.equal(run('gameState.score'),0);assert(elements.get('#content').innerHTML.includes('Vamos aprender'));
run('setProfile({name:"RH",role:"RH"})');assert(run("allowed('game')"));assert.equal(run('gameState'),null);
assert(window.sstReady);assert.equal(elements.get('#intro').hidden,false);elements.get('#skip-intro').onclick();assert.equal(elements.get('#intro').hidden,true);assert.equal(elements.get('#login').inert,false);
console.log('OK: PINs locais validados pelo fluxo de login (inclusive cruzados), colaborador sem PIN, formato do campo por modo, inicialização, abertura e pular, 11 telas, zero registros, 38 NRs, QR-code, histórico, gráfico, EPI, exportação, exclusão de módulos e permissões, rodada completa do jogo, erros, pontuação e reinício.');
})().catch(e=>{console.error(e);process.exitCode=1});
