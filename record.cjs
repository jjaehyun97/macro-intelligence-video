const { chromium } = require('playwright');
const fs = require('fs'); const { execSync } = require('child_process');
const URL='https://macro-intelligence-demo.vercel.app/';
const dur = id => parseFloat(execSync(`ffmpeg -i audio/${id}/audio.mp3 2>&1 | grep -o "Duration: [0-9:.]*"`).toString().split(':').slice(-1)[0]);
const W=1440,H=810;
const CURSOR=`(()=>{addEventListener('DOMContentLoaded',()=>{if(location.protocol==='file:')return;const c=document.createElement('div');c.id='fc';c.style.cssText='position:fixed;z-index:99999;left:-50px;top:-50px;width:26px;height:26px;pointer-events:none;transition:left .5s cubic-bezier(.3,.7,.2,1),top .5s cubic-bezier(.3,.7,.2,1)';c.innerHTML='<svg width=26 height=26 viewBox="0 0 24 24"><path d="M3 2l7 19 2.5-7.5L20 11z" fill="#fff" stroke="#000" stroke-width="1.5"/></svg>';document.body.appendChild(c);addEventListener('mousemove',e=>{c.style.left=e.clientX+'px';c.style.top=e.clientY+'px'});addEventListener('mousedown',()=>{c.animate([{transform:'scale(1)'},{transform:'scale(.75)'},{transform:'scale(1)'}],{duration:300})})})})();`;
async function smooth(p, to, ms){ await p.evaluate(([to,ms])=>new Promise(r=>{const s=scrollY,t0=performance.now();const f=n=>{const k=Math.min(1,(n-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;scrollTo(0,s+(to-s)*e);k<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)}),[to,ms]); }
async function clickText(p, txt){ const el=p.locator('button').filter({hasText:new RegExp('^\s*'+txt.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))}).first(); const b=await el.boundingBox(); await p.mouse.move(b.x+b.width/2,b.y+b.height/2,{steps:20}); await p.waitForTimeout(450); await el.click(); }
async function tab(p,name){ await smooth(p,0,700); await clickText(p,name); await p.waitForTimeout(600); }
const y = async (p,txt)=>p.evaluate(t=>{const h=[...document.querySelectorAll('h2,h3')].find(e=>e.textContent.includes(t));return h?Math.round(h.getBoundingClientRect().top+scrollY-200):0},txt);

const scenes = {
 s01_title: {card:'title'}, s09_kiro:{card:'kiro'}, s10_repos:{card:'repos'}, s11_outro:{card:'outro'},
 s02_dashboard:{hash:'dashboard', run: async(p,T)=>{ await p.waitForTimeout(1200); await smooth(p,680,2500); await p.waitForTimeout(3500); await smooth(p,1250,T-8500); }},
 s03_evidence:{hash:'agents', run: async(p,T)=>{ await p.waitForTimeout(800); await smooth(p,await y(p,'Where this assessment'),2000); await p.waitForTimeout(2500); await smooth(p,await y(p,'Six Specialist'),2500); await p.waitForTimeout(1500); await smooth(p,await y(p,'Financial Conditions')-200,(T-10000)/2); await smooth(p,await y(p,'News vs.'),(T-10000)/2); }},
 s04_scenarios:{hash:'scenarios', run: async(p,T)=>{ await p.waitForTimeout(500); await smooth(p,await y(p,'Four Core'),1800); await p.waitForTimeout(1800); await tab(p,'Markets'); await smooth(p,await y(p,'Asset markets'),1500); await smooth(p,(await y(p,'Asset markets'))+500,T-7500); }},
 s05_people:{hash:'advisory', run: async(p,T)=>{ const s=(T-1500)/3; await p.waitForTimeout(300); await smooth(p,680,1200); await p.waitForTimeout(s-1500); await tab(p,'By occupation'); await smooth(p,680,1200); await p.waitForTimeout(s-2900); await tab(p,'Household behavior'); await smooth(p,680,1200); }},
 s06_simulator:{hash:'simulator', run: async(p,T)=>{ await p.waitForTimeout(400); await smooth(p,await y(p,'Your Conditions'),1600);
    const sl=p.locator('input[type=range]').first(); const b=await sl.boundingBox(); const fx=f=>b.x+8+(b.width-16)*f, cy=b.y+b.height/2;
    await p.mouse.move(fx(0.148),cy,{steps:20}); await p.waitForTimeout(300); await p.mouse.down(); await p.mouse.move(fx(0.248),cy,{steps:40}); await p.mouse.up();
    await p.waitForTimeout(1200); await smooth(p,await y(p,'Results by Scenario'),T-5000); }},
 s07_ask:{hash:'ask', run: async(p,T)=>{ await p.waitForTimeout(300); await smooth(p,await y(p,'Ask Macro'),1300); await clickText(p,'Where is the BOK Base Rate headed over the next 3 months?'); await p.waitForTimeout(2500); await smooth(p,(await y(p,'Ask Macro'))+260,T-5000); }},
 s08_track:{hash:'backtest', run: async(p,T)=>{ await p.waitForTimeout(500); await smooth(p,640,1800); await p.waitForTimeout(2500); await smooth(p,1400,T-5500); }},
};
(async()=>{
  const only=process.argv[2]; fs.mkdirSync('raw',{recursive:true});
  const b=await chromium.launch();
  for (const [id,sc] of Object.entries(scenes)){
    if(only && !only.split(',').includes(id)) continue;
    const T=Math.round((dur(id)+1.0)*1000);
    const ctx=await b.newContext({viewport:{width:W,height:H},recordVideo:{dir:'raw/tmp',size:{width:W,height:H}}});
    await ctx.addInitScript(`localStorage.setItem('mi.lang','en');localStorage.setItem('mi.theme','dark');`+CURSOR);
    const t0=Date.now(); const p=await ctx.newPage();
    await p.goto(sc.card?'file:///root/workspace/video/cards/'+sc.card+'.html':URL+'#'+sc.hash,{waitUntil:'networkidle'});
    await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(sc.card?0:500);
    const lead=(Date.now()-t0)/1000; const t1=Date.now();
    if(sc.run) await sc.run(p,T);
    const rest=T-(Date.now()-t1); if(rest>0) await p.waitForTimeout(rest);
    await p.waitForTimeout(300);
    const v=p.video(); await ctx.close(); const src=await v.path();
    execSync(`ffmpeg -y -loglevel error -ss ${lead.toFixed(2)} -i ${src} -t ${(T/1000).toFixed(2)} -vf "fps=30,scale=1920:1080:flags=lanczos" -c:v libx264 -crf 18 -pix_fmt yuv420p raw/${id}.mp4`);
    fs.unlinkSync(src); console.log(id,'T',T,'lead',lead.toFixed(2));
  }
  await b.close();
})();
