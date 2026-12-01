import {catalog} from './catalog.mjs';
export {catalog};
const MAX=2000000;
const fold=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase('pt-BR');
const escapeRegex=s=>s.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&');
const patterns=new Map(catalog.map(c=>[c.id,c.groups.map(g=>g.map(t=>new RegExp('(?:^|[^a-z0-9])'+escapeRegex(fold(t))+'(?=$|[^a-z0-9])','u')))]));
const uncertain=/(?:^|[^a-z0-9])(?:nao|nunca|jamais|sem|dispensa|dispensado|dispensada|inexistente|ausente|opcional|pretende|planeja|futuramente|excecao|exceto|deveria|poderia|pendente|proposta|proposto|ignore|ignorar)(?=$|[^a-z0-9])/u;
function check(text){if(typeof text!=='string'||!text.trim()||text.length>MAX)throw new TypeError('Informe texto não vazio de até 2 milhões de caracteres.')}
function sections(text){return text.split(/\r?\n/).flatMap((line,i)=>line.split(/(?<=[.!?])\s+/).map(s=>({quote:s.trim(),line:i+1}))).filter(s=>s.quote)}
function relevant(c,s){const n=fold(s);return patterns.get(c.id).every(g=>g.some(p=>p.test(n)))}
function ambiguous(s){return uncertain.test(fold(s))}
export function analyze(text){check(text);const parts=sections(text);const results=catalog.map(c=>{const matches=parts.filter(p=>relevant(c,p.quote));const status=!matches.length?'nao_localizado':matches.some(p=>ambiguous(p.quote))?'incerto':'indicio';return {id:c.id,title:c.title,reference:c.reference,status,evidence:matches.slice(0,3),recommendation:c.recommendation}});return {method:'regras',catalogVersion:'0.1.1',requiresHumanReview:true,results,matchRate:100*results.filter(r=>r.status==='indicio').length/results.length}}
function literal(lines,e){return !!e&&typeof e.quote==='string'&&!!e.quote.trim()&&Number.isInteger(e.line)&&e.line>=1&&typeof lines[e.line-1]==='string'&&lines[e.line-1].includes(e.quote)}
export function verifyEvidence(text,evidence){check(text);return literal(text.split(/\r?\n/),evidence)}
export function validateModelResult(text,raw){check(text);if(typeof raw!=='string'||raw.length>100000)throw new TypeError('Resposta inválida');const result=JSON.parse(raw);if(!Array.isArray(result)||result.length!==catalog.length)throw new TypeError('Resposta incompleta ou formato inválido');const seen=new Set(),lines=text.split(/\r?\n/),parts=sections(text);const out=result.map(r=>{const c=r&&catalog.find(c=>c.id===r.id);if(!c||seen.has(r.id)||!['indicio','nao_localizado','incerto'].includes(r.status)||!Array.isArray(r.evidence)||r.evidence.length>3)throw new TypeError('Requisito inválido');seen.add(r.id);const evidence=r.evidence.filter(e=>literal(lines,e)&&relevant(c,e.quote)).map(e=>({quote:e.quote,line:e.line}));const conflicting=parts.some(p=>relevant(c,p.quote)&&ambiguous(p.quote));const reliable=evidence.some(e=>!ambiguous(e.quote)&&!ambiguous(lines[e.line-1]));const status=r.status==='indicio'&&(!reliable||conflicting)?'incerto':r.status==='nao_localizado'&&parts.some(p=>relevant(c,p.quote))?'incerto':r.status;return {id:r.id,status,evidence,requiresHumanReview:true}});return out}
export function capabilities(){return {rules:true,webgpu:typeof navigator!=='undefined'&&!!navigator.gpu,inferenceEnabled:false}}
