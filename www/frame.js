document.head.insertAdjacentHTML('beforeend',`<style>
.nf{position:fixed;inset:0;display:flex;flex-direction:column;background:#000;padding-top:env(safe-area-inset-top)}
.nd{flex:1;min-height:90px;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-end;padding:8px 26px 10px;overflow:hidden;word-break:break-all;text-align:right}
.nd b{font-weight:300;line-height:1.1;color:#fff}
.nd small{color:#8e8e93;font-size:30px;min-height:36px;margin-top:6px}
.nt{display:flex;align-items:center;gap:6px;padding:6px 8px 10px;border-bottom:1px solid #2a2a2c;margin:0 14px}
.nt button{background:none;border:0;padding:10px;color:#e5e5ea;display:grid;place-items:center;font-size:15px;font-weight:600}
.nt svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.nt .sp{flex:1}
.nt .bk{color:#4ade80}
.sx{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:12px 16px 0}
.sx button{height:42px;border:0;border-radius:21px;background:#1c1c1e;color:#c4b5fd;font-size:16px}
.pd{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;padding:14px 16px calc(14px + env(safe-area-inset-bottom) + var(--adh))}
.pd button{aspect-ratio:1;border:0;border-radius:50%;background:#1c1c1e;color:#fff;font-size:clamp(26px,8.5vw,36px);font-weight:300}
.pd .fn{background:#2e2e30}
.pd .op{background:#9b9b9f;color:#111}
.pd .eq{background:#22a722;color:#fff}
.pd button:active,.sx button:active{filter:brightness(1.35)}
.hv{position:fixed;inset:0;background:#000e;z-index:9;display:flex;flex-direction:column;padding:calc(16px + env(safe-area-inset-top)) 16px 16px}
.hv .l{flex:1;overflow:auto}
.hv p{margin:0;padding:14px 4px;border-bottom:1px solid #222;text-align:right;color:#8e8e93}
.hv p b{display:block;color:#fff;font-size:26px;font-weight:300}
</style>`);
const IC={h:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',r:'<svg viewBox="0 0 24 24"><rect x="2" y="8" width="20" height="8" rx="2"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4"/></svg>',s:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 12l2 3 3-7h4M7 18h10"/></svg>',b:'<svg viewBox="0 0 24 24"><path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z"/><path d="M13 9l4 6M17 9l-4 6"/></svg>'};
let HS=[];try{HS=JSON.parse(localStorage.getItem('hs')||'[]')}catch(e){}
const _kp=kp;
kp=function(k){
 if(k=='()'){const o=(ex.match(/\(/g)||[]).length,c=(ex.match(/\)/g)||[]).length;k=o>c&&/[0-9.)π%]$/.test(ex)?')':'('}
 if(k=='±'){
  const m=ex.match(/^(.*?)([0-9.]+)$/);
  if(m){let p=m[1];
   if(p==''||/[×÷^(]$/.test(p))p+='−';
   else if(p.endsWith('+'))p=p.slice(0,-1)+'−';
   else if(p.endsWith('−'))p=(p.length==1||/[×÷^(+−]$/.test(p.slice(0,-1)))?p.slice(0,-1):p.slice(0,-1)+'+';
   ex=p+m[2];dn=false;
  }else if(ex==''){ex='−'}
  disp();return;
 }
 if(k=='='){const r=ev(ex);if(isFinite(r)&&/[+−×÷^%(]/.test(ex)){HS.unshift({e:ex,r:String(+r.toPrecision(12)).replace('-','−')});HS=HS.slice(0,30);try{localStorage.setItem('hs',JSON.stringify(HS))}catch(e){}}}
 _kp(k);
};
const _d=disp;
disp=function(){
 _d();
 const e=$('#ex'),s=$('#rs');
 if(!e)return;
 const n=e.textContent.length;
 e.style.fontSize=(n<=7?76:n<=10?58:n<=14?44:32)+'px';
 if(!ex||s.textContent==ex)s.textContent='';
};
function hist(){
 const d=document.createElement('div');d.className='hv';
 d.innerHTML=`<div class="l">${HS.map((h,i)=>`<p onclick="useH(${i})">${h.e}<b>= ${h.r}</b></p>`).join('')||`<p>${T('अभी कोई इतिहास नहीं','No history yet')}</p>`}</div><div class="nt" style="border:0"><button onclick="clrH()">${T('साफ़ करें','Clear')}</button><span class="sp"></span><button onclick="this.closest('.hv').remove()">✕</button></div>`;
 document.body.appendChild(d);
}
function useH(i){ex=HS[i].r;dn=true;document.querySelector('.hv').remove();disp()}
function clrH(){HS=[];try{localStorage.removeItem('hs')}catch(e){}document.querySelector('.hv').remove()}
const _s3=show;
show=function(k){
 const c=C[k]();
 if(!c.x)return _s3(k);
 if(!(history.state&&history.state.t))history.pushState({t:1},'');
 cur=k;ex='';dn=false;
 const sci=k=='sci',B=(x,cl)=>`<button class="${cl||''}" onclick="kp('${x}')">${x}</button>`;
 $('#app').innerHTML=`<div class="nf"><div class="nd"><b id="ex">0</b><small id="rs"></small></div>
<div class="nt"><button onclick="hist()">${IC.h}</button><button onclick="home()">${IC.r}</button><button onclick="show('${sci?'calc':'sci'}')" style="${sci?'color:#c4b5fd':''}">${IC.s}</button>${sci?`<button onclick="tgd(this)">${dg?'DEG':'RAD'}</button>`:''}<span class="sp"></span><button class="bk" onclick="kp('⌫')">${IC.b}</button></div>
${sci?`<div class="sx">${['sin(','cos(','tan(','^','log(','ln(','√(','π'].map(x=>B(x)).join('')}</div>`:''}
<div class="pd">${[['C','fn'],['()','fn'],['%','fn'],['÷','op'],['7'],['8'],['9'],['×','op'],['4'],['5'],['6'],['−','op'],['1'],['2'],['3'],['+','op'],['±'],['0'],['.'],['=','eq']].map(a=>B(a[0],a[1])).join('')}</div></div>`;
 disp();
};
