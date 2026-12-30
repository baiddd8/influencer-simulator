// Repère chaque texte français dans le code du jeu. Une phrase à trous s'écrit « ‹0› vidéos », une balise ⟨0⟩.
const acorn=require('acorn'),fs=require('fs'),path=require('path');
const R=path.join(__dirname,'..');
const html=fs.readFileSync(R+'/index.html','utf8'),files=[...html.matchAll(/<script src="(js\/[^"?]+)/g)].map(m=>m[1]);
const EXCL=new Set(['défi','sérieux','humour','drama','Enzo','fr']);
const attrs=/(aria-label|placeholder|title|alt)="[^"]*[A-Za-zÀ-ÿ]{2}/;
// les balises sans texte lisible deviennent ⟨n⟩
function serre(k){const t=[];const s=k.replace(/<[^<>]*>/g,x=>attrs.test(x)&&x.length<400?x:(t.push(x),'⟨'+(t.length-1)+'⟩'));return{s,t}}
const mots=s=>s.replace(/⟨\d+⟩|‹\d+›|<[^>]*>|[a-z-]+="[^"]*"/g,' ');
function utile(v){const{s}=serre(v);const m=mots(s).trim()+' '+(attrs.test(s)?'Label x':'');if(!/[A-Za-zÀ-ÿ]{2}/.test(m))return false;
 if(EXCL.has(v))return false;if(/^[#.\[]?[\w.\[\]=#:>\s"'()-]*$/.test(v)&&/[#\[=]|^\.[a-z]/.test(v))return false;
 if(/^[MmLlHhVvCcSsQqTtAaZz0-9 .,\-‹›]+$/.test(m))return false;
 if(/(px|vh|var\(--|rgba?\(|translate|scale\(|rotate\(|ease|linear)/.test(m)&&!/[À-ÿ’]/.test(m))return false;
 return /[À-ÿ’!?…]/.test(m)||/[A-Za-z]{2,}\s+[A-Za-z]/.test(m)||/(^|[^A-Za-z])[A-Z][a-z]{2,}/.test(m)||/[A-Z]{4,}/.test(m)||s!==v&&/[a-z]{3}/.test(m)}
const cle=n=>n.type==='TemplateLiteral'?n.quasis.map((q,i)=>q.value.cooked+(i<n.expressions.length?'‹'+i+'›':'')).join(''):n.value;
function parcours(ast,f){(function w(o,par,ch){if(!o||typeof o!=='object')return;if(Array.isArray(o))return o.forEach(x=>w(x,par,ch));if(o.type)f(o,par,ch);for(const q in o)if(q!=='type'&&q!=='quasis'&&o[q]&&typeof o[q]==='object')w(o[q],o.type?o:par,q)})(ast)}
// tous les textes du jeu, sans doublon
function textes(){const U=new Set();for(const f of files)parcours(acorn.parse(fs.readFileSync(path.join(R,f),'utf8'),{ecmaVersion:'latest'}),n=>{if(!(n.type==='Literal'&&typeof n.value==='string'||n.type==='TemplateLiteral'))return;const k=cle(n);if(k.trim()&&utile(k))U.add(k)});return[...U]}
module.exports={acorn,serre,utile,cle,parcours,textes,racine:R,fichiers:files};
