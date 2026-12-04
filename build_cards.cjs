const fs = require('fs');
const P = '/root/workspace/repos/macro-intelligence-plan/';
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const base = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1440px;height:810px;overflow:hidden;background:#070b18;color:#e6e9f5;font-family:Pretendard,'Noto Sans CJK KR','Noto Sans',system-ui,sans-serif}
body{background:radial-gradient(900px 500px at 75% -10%,rgba(124,92,255,.28),transparent 60%),radial-gradient(700px 500px at 0% 110%,rgba(255,140,50,.14),transparent 60%),#070b18}
.fade{opacity:0;transform:translateY(18px);animation:in .9s cubic-bezier(.2,.7,.2,1) forwards}
@keyframes in{to{opacity:1;transform:none}}
.badge{display:inline-flex;gap:8px;align-items:center;padding:8px 16px;border-radius:999px;border:1px solid rgba(160,140,255,.45);background:rgba(124,92,255,.14);color:#cfc6ff;font-size:20px;font-weight:600}
.grad{background:linear-gradient(90deg,#7aa2ff,#b28dff 50%,#ff9a5a);-webkit-background-clip:text;background-clip:text;color:transparent}
`;
const gauge = (s=120)=>`<svg width="${s}" height="${s*0.62}" viewBox="0 0 100 62"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#5ad1a0"/><stop offset=".5" stop-color="#ffd24a"/><stop offset="1" stop-color="#ff5a6a"/></linearGradient></defs><path d="M10 56 A40 40 0 0 1 90 56" fill="none" stroke="url(#g)" stroke-width="10" stroke-linecap="round"/><line x1="50" y1="56" x2="70" y2="24" stroke="#fff" stroke-width="5" stroke-linecap="round" style="transform-origin:50px 56px;animation:sw 2.4s ease-in-out infinite alternate"/><circle cx="50" cy="56" r="6" fill="#fff"/></svg><style>@keyframes sw{from{transform:rotate(-70deg)}to{transform:rotate(8deg)}}</style>`;

// TITLE
fs.writeFileSync('cards/title.html', `<html><head><style>${base}
.wrap{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;text-align:center}
.q{display:flex;gap:22px}.q div{padding:14px 26px;border-radius:16px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);font-size:30px;font-weight:600}
h1{font-size:96px;font-weight:800;letter-spacing:-2px}
.sub{font-size:32px;color:#aab3d0}
</style></head><body><div class="wrap">
<div class="q"><div class="fade" style="animation-delay:.2s">🏠 Mortgage</div><div class="fade" style="animation-delay:.9s">💰 Savings</div><div class="fade" style="animation-delay:1.6s">💼 Jobs</div></div>
<div class="fade" style="animation-delay:3.6s;font-size:30px;color:#8b93b3">…all move with one rate decision. Most forecasts are a black box.</div>
<div class="fade" style="animation-delay:6.4s;display:flex;align-items:center;gap:26px">${gauge(150)}<h1>Macro <span class="grad">Intelligence</span></h1></div>
<div class="fade sub" style="animation-delay:7.6s">AI macro &amp; rate outlook — probabilities you can check</div>
<div class="fade" style="animation-delay:9.6s"><span class="badge">👻 Built spec-first with Kiro</span></div>
</div></body></html>`);

// KIRO
const req = esc(fs.readFileSync(P+'.kiro/specs/macro-intelligence/requirements.md','utf8').split('\n').slice(0,70).join('\n'));
const tasks = esc(fs.readFileSync(P+'.kiro/specs/macro-intelligence/tasks.md','utf8').split('\n').slice(0,60).join('\n'));
const agent = esc(JSON.stringify((({name,description,tools,permissions})=>({name,description,tools,permissions}))(JSON.parse(fs.readFileSync(P+'.kiro/agents/spec-reviewer.json','utf8'))),null,2));
fs.writeFileSync('cards/kiro.html', `<html><head><style>${base}
.win{position:absolute;left:70px;right:70px;top:90px;bottom:60px;border-radius:18px;background:#0d1226;border:1px solid rgba(255,255,255,.1);box-shadow:0 30px 80px rgba(0,0,0,.5);overflow:hidden;display:flex;flex-direction:column}
.bar{height:44px;display:flex;align-items:center;gap:8px;padding:0 16px;background:#11183a;border-bottom:1px solid rgba(255,255,255,.08);font-size:16px;color:#9aa3c7}
.dot{width:12px;height:12px;border-radius:50%}
.main{flex:1;display:flex;min-height:0}
.tree{width:330px;padding:18px 14px;border-right:1px solid rgba(255,255,255,.08);font-family:'JetBrains Mono',monospace,'Noto Sans CJK KR';font-size:16px;line-height:2;color:#aab3d0}
.tree .on{background:rgba(124,92,255,.22);color:#fff;border-radius:6px}
.tree div{padding:0 8px;white-space:nowrap}
.pane{flex:1;position:relative;overflow:hidden}
.doc{position:absolute;inset:0;padding:24px 30px;font-family:monospace,'Noto Sans CJK KR';font-size:17px;line-height:1.65;white-space:pre-wrap;color:#cfd6f0;opacity:0;transition:opacity .6s}
.doc.on{opacity:1}
.doc .h{color:#b9a6ff;font-weight:700}
.top{position:absolute;left:70px;top:26px;display:flex;gap:14px;align-items:center;font-size:28px;font-weight:700}
.hl{background:rgba(255,154,90,.22);outline:2px solid rgba(255,154,90,.7);border-radius:4px}
</style></head><body>
<div class="top fade"><span class="badge">👻 Kiro</span> Spec-driven development</div>
<div class="win fade" style="animation-delay:.3s"><div class="bar"><span class="dot" style="background:#ff5f57"></span><span class="dot" style="background:#febc2e"></span><span class="dot" style="background:#28c840"></span>&nbsp; macro-intelligence-plan</div>
<div class="main"><div class="tree">
<div>📁 .kiro</div><div>&nbsp;&nbsp;📁 specs/macro-intelligence</div>
<div id="t0" class="on">&nbsp;&nbsp;&nbsp;&nbsp;📄 requirements.md</div><div id="t1">&nbsp;&nbsp;&nbsp;&nbsp;📄 design.md</div><div id="t2">&nbsp;&nbsp;&nbsp;&nbsp;📄 tasks.md</div>
<div>&nbsp;&nbsp;📁 agents</div><div id="t3">&nbsp;&nbsp;&nbsp;&nbsp;🤖 spec-reviewer.json</div>
<div>📁 docs</div><div>📁 history</div><div>📁 mentor</div></div>
<div class="pane">
<div class="doc on" id="d0">${req.replace(/^(#.*)$/gm,'<span class="h">$1</span>')}</div>
<div class="doc" id="d2">${tasks.replace(/^(#.*)$/gm,'<span class="h">$1</span>')}</div>
<div class="doc" id="d3">${agent.replace(/("effect": "deny")/g,'<span class="hl">$1</span>')}</div>
</div></div></div>
<script>
const seq=[[0,0],[4500,2],[8800,3]];
seq.forEach(([t,i])=>setTimeout(()=>{document.querySelectorAll('.doc').forEach(d=>d.classList.remove('on'));document.getElementById('d'+i).classList.add('on');document.querySelectorAll('.tree div').forEach(d=>d.classList.remove('on'));document.getElementById('t'+i).classList.add('on');},t));
let y=0;setInterval(()=>{const d=document.querySelector('.doc.on');if(d&&d.id!=='d3'){d.scrollTop=0;y+=0.6;d.style.transform='translateY('+(-y)+'px)'}},16);
setTimeout(()=>{y=0;document.querySelectorAll('.doc').forEach(d=>d.style.transform='')},4500);
setTimeout(()=>{y=0;document.querySelectorAll('.doc').forEach(d=>d.style.transform='')},8800);
</script></body></html>`);

// REPOS
const card=(d,icon,name,tag,lines,col)=>`<div class="c fade" style="animation-delay:${d}s;border-color:${col}"><div class="ic">${icon}</div><div class="n">${name}</div><div class="tg" style="color:${col}">${tag}</div><ul>${lines.map(l=>`<li>${l}</li>`).join('')}</ul></div>`;
fs.writeFileSync('cards/repos.html', `<html><head><style>${base}
h2{position:absolute;top:70px;width:100%;text-align:center;font-size:48px;font-weight:800}
.row{position:absolute;top:200px;left:80px;right:80px;display:flex;gap:30px;align-items:stretch}
.c{flex:1;border-radius:22px;padding:30px;background:rgba(255,255,255,.04);border:2px solid;min-height:440px}
.ic{font-size:52px}.n{font-family:monospace;font-size:21px;white-space:nowrap;font-weight:700;margin-top:12px}.tg{font-size:22px;font-weight:700;margin:6px 0 18px}
ul{list-style:none;font-size:21px;line-height:1.7;color:#c3cae6}li:before{content:'▸ ';color:#7b84a8}
.ar{align-self:center;font-size:44px;color:#59618a}
</style></head><body><h2 class="fade">One product, <span class="grad">three repositories</span></h2>
<div class="row">
${card(1.0,'📐','macro-intelligence-plan','PLAN · Kiro specs & docs',['.kiro/specs: requirements · design · tasks','spec-reviewer custom agent','Module docs, work history','Mentor & audit materials'],'#b28dff')}
<div class="ar fade" style="animation-delay:4s">→</div>
${card(4.4,'⚙️','macro-intelligence-core','CORE · Python engine',['Collect real data (ECOS, FRED…)','6 LLM agents → direction × strength','Ordinal logit → probabilities','Backtest, hash-frozen forecasts, FastAPI'],'#5ad1a0')}
<div class="ar fade" style="animation-delay:7s">→</div>
${card(7.4,'🖥️','macro-intelligence-demo','DEMO · React web app',['13 tabs, 5 languages','Live snapshot + mock fallback','Loan simulator in-browser','Deployed on Vercel'],'#ff9a5a')}
</div></body></html>`);

// OUTRO
fs.writeFileSync('cards/outro.html', `<html><head><style>${base}
.wrap{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;text-align:center}
h1{font-size:84px;font-weight:800}.t{font-size:38px;color:#c3cae6}
.url{font-family:monospace;font-size:34px;padding:16px 30px;border-radius:14px;background:rgba(122,162,255,.12);border:1px solid rgba(122,162,255,.5);color:#bcd0ff}
.d{font-size:18px;color:#6f7797;margin-top:20px}
</style></head><body><div class="wrap">
<div class="fade" style="display:flex;align-items:center;gap:22px">${gauge(120)}<h1>Macro <span class="grad">Intelligence</span></h1></div>
<div class="fade t" style="animation-delay:.9s">Probabilities you can check.</div>
<div class="fade url" style="animation-delay:2.4s">macro-intelligence-demo.vercel.app</div>
<div class="fade" style="animation-delay:3.4s"><span class="badge">👻 Built with Kiro · #Kiroween</span></div>
<div class="fade d" style="animation-delay:4s">Information only · not investment advice</div>
</div></body></html>`);
console.log('cards built');
