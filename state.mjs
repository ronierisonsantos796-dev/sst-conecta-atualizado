import {checkRole,codesConfigured} from './access.mjs';
import {reportMetrics,CHANNEL_CATEGORIES,CHANNEL_STATUSES} from './metrics.mjs';
export const GROUPS=['risks','incidents','wellbeing','psych','surveys','epis','trainings','confidential'];
const ALL=[...GROUPS,'history'],general=r=>r==='CEO'||r==='Profissional de SST';
export const empty=()=>Object.fromEntries(ALL.map(g=>[g,[]]));
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
export function visible(data,role){
 if(role==='CEO')return {...empty(),confidential:data.confidential,metrics:reportMetrics(data)};
 if(role==='Profissional de SST')return data;
 const allowed=role==='RH'?['wellbeing','psych','surveys','confidential']:[];
 return Object.fromEntries(ALL.map(g=>[g,allowed.includes(g)?data[g]:[]]));
}
function canWrite(role,g){return role==='Profissional de SST'||role==='RH'&&['wellbeing','psych','surveys','confidential'].includes(g)||role==='Colaborador'&&['risks','incidents','wellbeing','psych','surveys','confidential'].includes(g)}
const fail=(message,status=400)=>Object.assign(new Error(message),{status});
const shape={risks:['description','sector','category','priority','immediate','photo','status'],incidents:['type','description','sector','occurred','severity','immediate','photo'],wellbeing:['sector','mood','note'],psych:['topic','level'],surveys:['answers'],epis:['type','item','ca','quantity','sector','destination','replaceDate','note'],trainings:['type','title','sector','planned','participants','status','hours','validUntil','note'],confidential:['category','description','status'],history:['recordId','group','text','role']};
function validate(g,v){if(!v||typeof v!=='object'||Array.isArray(v)||typeof v.id!=='string'||!v.id||v.id.length>100||typeof v.date!=='string'||v.date.length>50)throw fail('Registro inválido.');for(const [k,x] of Object.entries(v)){if(!['id','date',...shape[g]].includes(k))throw fail('Campo de registro inválido.');if(k==='answers'){if(!Array.isArray(x)||x.length!==6||x.some(a=>!Number.isInteger(a)||a<1||a>4))throw fail('Questionário inválido.');continue}if(typeof x!=='string'&&typeof x!=='number')throw fail('Valor inválido.');if(k==='photo'){if(typeof x!=='string'||x.length>850000||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(x))throw fail('Fotografia inválida ou muito grande.')}else if(String(x).length>1000)throw fail('Campo muito longo.')}
 if(g==='confidential'&&(!CHANNEL_CATEGORIES.includes(v.category)||typeof v.description!=='string'||!v.description.trim()||v.description.length>500||!CHANNEL_STATUSES.includes(v.status)))throw fail('Relato inválido.');
 if(g==='surveys'&&!Array.isArray(v.answers))throw fail('Questionário incompleto.');
 if(g==='epis'&&(!['Entrada','Entrega'].includes(v.type)||!Number.isInteger(Number(v.quantity))||Number(v.quantity)<1))throw fail('Movimentação de EPI inválida.');
 if(g==='trainings'&&(!Number.isInteger(Number(v.participants))||Number(v.participants)<0))throw fail('Participações inválidas.');
}
export function applyChanges(original,changes,role){if(!Array.isArray(changes)||changes.length>12||!changes.length)throw fail('Alterações inválidas.');const data=structuredClone(original);for(const ch of changes){const g=ch?.group,v=ch?.value;if(!ALL.includes(g))throw fail('Módulo inválido.');validate(g,v);
 if(g==='history'){if(v.group==='confidential')throw fail('Histórico de relatos não permitido.',403);if(role==='CEO'||(role!=='Profissional de SST'&&!canWrite(role,v.group))||ch.before||v.role!==role)throw fail('Alteração de histórico não autorizada.',403);if(!data[v.group]?.some(r=>r.id===v.recordId))throw fail('Registro de origem não encontrado.')}
 else if(!canWrite(role,g))throw fail('Seu perfil não pode alterar este módulo.',403);
 if(role!=='Profissional de SST'&&!(role==='RH'&&g==='confidential')&&ch.before)throw fail('Seu perfil não pode alterar registros existentes.',403);
 if(role==='Colaborador'&&g==='risks'&&(v.status!=='Aberto'))throw fail('Somente SST pode atualizar o status.',403);
 const i=data[g].findIndex(x=>x.id===v.id);
 if(g==='confidential'){
   if(i<0&&v.status!=='Recebido')throw fail('Novo relato deve iniciar como recebido.');
   if(i>=0&&(!['RH','Profissional de SST'].includes(role)||Object.keys(v).some(k=>k!=='status'&&v[k]!==data[g][i][k])||Object.keys(data[g][i]).some(k=>k!=='status'&&v[k]!==data[g][i][k])))throw fail('Somente o status do relato pode ser alterado.',403);
 }
 if(i>=0){if(JSON.stringify(data[g][i])===JSON.stringify(v))continue;if(!ch.before||JSON.stringify(ch.before)!==JSON.stringify(data[g][i]))throw fail('Outro usuário alterou este registro. Feche e abra novamente antes de tentar.',409);data[g][i]=v}
 else{if(ch.before)throw fail('O registro mudou. Atualize e tente novamente.',409);data[g].push(v)}
 if(data[g].length>2500)throw fail('Limite de registros do protótipo atingido.',413);
 }
 const stock=new Map();for(const r of data.epis){const k=norm(r.item)+'|'+String(r.ca||'').trim();stock.set(k,(stock.get(k)||0)+(r.type==='Entrada'?1:-1)*Number(r.quantity))}if([...stock.values()].some(n=>n<0))throw fail('Estoque insuficiente para esta entrega. Atualize o saldo.',409);
 if(Buffer.byteLength(JSON.stringify(data))>3_000_000)throw fail('Limite de armazenamento da demonstração atingido. Evite fotos grandes.',413);
 return data}
const json=(status,obj)=>new Response(JSON.stringify(obj),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
export function handlerWithStore(getStore,env=process.env){return async function handler(req){if(req.method!=='POST')return json(405,{error:'Método não permitido.'});if(!codesConfigured(env))return json(503,{error:'Modo compartilhado não configurado: defina os três PINs de perfil distintos (3 números cada) no servidor.'});if(Number(req.headers.get('content-length')||0)>3_000_000)return json(413,{error:'Registro muito grande.'});let b;try{const raw=await req.text();if(Buffer.byteLength(raw)>3_000_000)return json(413,{error:'Registro muito grande.'});b=JSON.parse(raw)}catch{return json(400,{error:'Dados inválidos.'})}
 if(!checkRole(b?.role,b?.code,env))return json(401,{error:'Código de acesso incorreto para este perfil.'});try{const store=getStore({name:'sst-conecta-v6',consistency:'strong'}),key='registros-v6';if(b.operation==='read'){const state=await store.getWithMetadata(key,{type:'json',consistency:'strong'});return json(200,{data:visible(state?.data||empty(),b.role)})}if(b.operation!=='commit')return json(400,{error:'Operação inválida.'});for(let tries=0;tries<5;tries++){const state=await store.getWithMetadata(key,{type:'json',consistency:'strong'}),next=applyChanges(state?.data||empty(),b.changes,b.role);const result=await store.setJSON(key,next,state?{onlyIfMatch:state.etag}:{onlyIfNew:true});if(result.modified)return json(200,{data:visible(next,b.role)})}
 return json(409,{error:'Vários registros sendo enviados. Tente novamente.'})}catch(err){return json(err.status||503,{error:err.status?err.message:'Armazenamento compartilhado temporariamente indisponível.'})}}}
