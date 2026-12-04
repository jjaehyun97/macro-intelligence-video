const fs=require('fs'); const {execSync}=require('child_process');
const items=JSON.parse(fs.readFileSync('script.json','utf8'));
const dur=f=>parseFloat(execSync(`ffmpeg -i ${f} 2>&1 | grep -o "Duration: [0-9:.]*"`).toString().split(':').slice(-1)[0]);
const DELAY=0.4; fs.mkdirSync('seg',{recursive:true});
const ts=t=>{const h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=(t%60).toFixed(2).padStart(5,'0');return `${h}:${String(m).padStart(2,'0')}:${s}`};
let ass=`[Script Info]\nScriptType: v4.00+\nPlayResX: 1920\nPlayResY: 1080\nWrapStyle: 0\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: Default,Noto Sans,40,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,1,0,0,0,100,100,0,0,4,14,0,2,200,200,46,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n`;
let t=0; const list=[];
for(const it of items){
  const a=`audio/${it.id}/audio.mp3`, ad=dur(a), vd=dur(`raw/${it.id}.mp4`);
  const out=`seg/${it.id}.mp4`;
  execSync(`ffmpeg -y -loglevel error -i raw/${it.id}.mp4 -i ${a} -filter_complex "[0:v]fade=t=in:st=0:d=0.3,fade=t=out:st=${(vd-0.3).toFixed(2)}:d=0.3[v];[1:a]adelay=${DELAY*1000}|${DELAY*1000},apad,atrim=0:${vd.toFixed(2)},aresample=48000[a]" -map "[v]" -map "[a]" -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -ac 2 ${out}`);
  // subtitle chunks
  const sents=it.text.replace(/A\.P\.I\./g,'API').replace('macro intelligence demo dot vercel dot app','macro-intelligence-demo.vercel.app').match(/[^.?!:]+[.?!:]+|[^.?!:]+$/g).map(s=>s.trim()).filter(Boolean);
  const chunks=[]; for(const s of sents){ if(s.length>95){const w=s.split(' ');const h=Math.ceil(w.length/2);chunks.push(w.slice(0,h).join(' '),w.slice(h).join(' '))} else chunks.push(s) }
  const total=chunks.reduce((n,c)=>n+c.length,0); let c0=t+DELAY;
  for(const c of chunks){const d=ad*c.length/total; ass+=`Dialogue: 0,${ts(c0)},${ts(c0+d-0.05)},Default,,0,0,0,,${c}\n`; c0+=d;}
  t+=vd; list.push(`file '${out}'`);
}
fs.writeFileSync('subs.ass',ass); fs.writeFileSync('list.txt',list.join('\n'));
execSync(`ffmpeg -y -loglevel error -f concat -safe 0 -i list.txt -c copy seg/all.mp4`);
execSync(`ffmpeg -y -loglevel error -i seg/all.mp4 -vf "subtitles=subs.ass" -c:v libx264 -crf 19 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart MacroIntelligence_Kiroween_demo.mp4`);
execSync(`ffmpeg -y -loglevel error -i seg/all.mp4 -c copy -movflags +faststart MacroIntelligence_Kiroween_demo_nosubs.mp4`);
console.log('total',t.toFixed(1),'s');
