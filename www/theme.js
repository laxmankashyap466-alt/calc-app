document.head.insertAdjacentHTML('beforeend',`<style>
:root{color-scheme:dark;--bg:#07090f;--cd:#12172a;--tx:#f1f5ff;--mu:#8a94b8;--bd:#222a47;--p:#8b5cf6;--p2:#d946ef;--adh:0px}
body{background:var(--bg);color:var(--tx);padding-bottom:40px}
.h2{padding:calc(18px + env(safe-area-inset-top)) 16px 8px;display:flex;justify-content:space-between;align-items:center}
.h2 b{font-size:22px;background:linear-gradient(90deg,#67e8f9,#c4b5fd,#f0abfc);-webkit-background-clip:text;background-clip:text;color:transparent}
.h2 button{padding:7px 14px;border-radius:18px;border:1px solid var(--bd);background:#ffffff0d;color:#fff;font-size:14px}
.sb{display:block;margin:6px 16px 14px;width:calc(100% - 32px);padding:13px 16px;border-radius:16px;border:1px solid var(--bd);background:var(--cd);color:var(--tx);font-size:16px;outline:0}
.sb:focus{border-color:var(--p)}
.hero2{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0 16px 4px}
.hero2 button{border:0;border-radius:22px;padding:22px 16px;color:#fff;font-size:18px;font-weight:600;text-align:left;line-height:1.6;box-shadow:0 10px 30px -10px #8b5cf6aa}
.hero2 .a{background:linear-gradient(135deg,#6366f1,#d946ef)}
.hero2 .b{background:linear-gradient(135deg,#06b6d4,#3b82f6)}
.hero2 button:active,.t2:active{transform:scale(.96)}
.sec h4{margin:20px 16px 10px;color:var(--c);font-size:13px;letter-spacing:1px;text-transform:uppercase}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:0 16px}
.t2{background:var(--cd);border:1px solid var(--bd);border-radius:18px;padding:14px 6px;color:var(--tx);font-size:12.5px;line-height:1.3;display:flex;flex-direction:column;align-items:center;gap:9px;min-height:104px}
.t2 i{display:grid;place-items:center;width:44px;height:44px;border-radius:14px;background:var(--c);font-style:normal;font-size:22px;box-shadow:0 6px 18px -6px var(--c)}
.fs{position:fixed;inset:0;display:flex;flex-direction:column;background:radial-gradient(120% 55% at 50% 0%,#1d1448 0%,var(--bg) 62%);padding:env(safe-area-inset-top) 0 calc(env(safe-area-inset-bottom) + var(--adh))}
.fb{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;color:var(--mu)}
.fb button{padding:8px 16px;border-radius:14px;border:1px solid var(--bd);background:#ffffff0d;color:#fff;font-size:15px}
.fd{flex:1;min-height:100px;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-end;padding:8px 22px 16px;text-align:right;word-break:break-all;overflow:hidden}
.fd small{color:var(--mu);font-size:22px;min-height:28px}
.fd b{font-size:clamp(40px,13vw,68px);font-weight:300;line-height:1.1}
.fk{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:10px;padding:0 12px 12px;flex:none;height:56%}
.sc .fk{height:46%}
.fk.kx{height:auto;grid-auto-rows:44px;padding-bottom:10px}
.fk button{border:0;border-radius:20px;background:#1a2036;color:#fff;font-size:26px}
.fk.kx button{font-size:16px;border-radius:14px}
.fk button:active{filter:brightness(1.5);transform:scale(.96)}
.fk .op{background:#3a2a0f;color:#fbbf24}
.fk .ac{background:#3a1424;color:#fb7185}
.fk .fn{background:#26204d;color:#c4b5fd}
.fk .eq{grid-column:span 4;background:linear-gradient(135deg,#6366f1,#d946ef);box-shadow:0 0 28px #8b5cf666}
</style>`);
const CATS=()=>[[T('वित्त','Finance'),'#06b6d4',['emi','sip','gst','intr','disc','split']],[T('रोज़मर्रा','Everyday'),'#f43f5e',['pct','age','dd','bmi']],[T('कन्वर्टर','Converters'),'#f59e0b',['len','wt','area','tmp']]];
function flt(q){
 q=q.trim().toLowerCase();
 document.querySelectorAll('.t2').forEach(t=>t.style.display=t.dataset.n.includes(q)?'':'none');
 document.querySelectorAll('.sec').forEach(s=>s.style.display=[...s.querySelectorAll('.t2')].some(t=>t.style.display!='none')?'':'none');
}
home=function(){
 if(history.state&&history.state.t)history.back();
 cur=null;
 const tile=(k,c)=>{const o=C[k]();return `<button class="t2" style="--c:${c}" data-n="${(o.n+' '+k).toLowerCase()}" onclick="show('${k}')"><i>${o.i}</i><span>${o.n}</span></button>`};
 $('#app').innerHTML=`<div class="h2"><b>🧮 ${T('स्मार्ट कैलकुलेटर','Smart Calculator')}</b><button onclick="tg()">${lang=='hi'?'English':'हिंदी'}</button></div>
<input class="sb" placeholder="${T('खोजें… (जैसे EMI, BMI)','Search… (e.g. EMI, BMI)')}" oninput="flt(this.value)">
<div class="hero2"><button class="a" onclick="show('calc')">🔢<br>${C.calc().n}</button><button class="b" onclick="show('sci')">🔬<br>${C.sci().n}</button></div>
${CATS().map(g=>`<div class="sec" style="--c:${g[1]}"><h4>${g[0]}</h4><div class="g3">${g[2].map(k=>tile(k,g[1])).join('')}</div></div>`).join('')}`;
};
const _s2=show;
show=function(k){
 const c=C[k]();
 if(!(history.state&&history.state.t))history.pushState({t:1},'');
 if(!c.x)return _s2(k);
 cur=k;ex='';dn=false;
 const sci=k=='sci',cl=x=>/^[0-9.()]$/.test(x)?'':'+−×÷%^'.includes(x)?'op':x=='C'||x=='⌫'?'ac':'fn',B=x=>`<button class="${cl(x)}" onclick="kp('${x}')">${x}</button>`;
 $('#app').innerHTML=`<div class="fs${sci?' sc':''}"><div class="fb"><button onclick="home()">←</button><span>${c.n}</span>${sci?`<button onclick="tgd(this)">${dg?'DEG':'RAD'}</button>`:'<span></span>'}</div><div class="fd"><small id="ex">0</small><b id="rs">0</b></div>${sci?`<div class="fk kx">${['sin(','cos(','tan(','^','log(','ln(','√(','π'].map(B).join('')}</div>`:''}<div class="fk">${['C','⌫','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','(','0',')','.'].map(B).join('')}<button class="eq" onclick="kp('=')">=</button></div></div>`;
 disp();
};
window.addEventListener('popstate',()=>{if(cur)home()});
home();
