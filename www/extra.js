document.head.insertAdjacentHTML('beforeend','<style>.disp{margin:14px 14px 0;background:var(--cd);border:1px solid var(--bd);border-radius:16px;padding:14px;text-align:right;min-height:96px;word-break:break-all}.disp small{display:block;color:var(--mu);font-size:18px;min-height:24px}.disp b{font-size:34px}.kp{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:14px}.kp.k5{grid-template-columns:repeat(5,1fr);margin-bottom:0}.kp button{padding:16px 0;font-size:20px;border-radius:14px;border:1px solid var(--bd);background:var(--cd);color:var(--tx)}.kp.k5 button{padding:12px 0;font-size:15px}.kp .op{color:var(--p);font-weight:600}.kp .eq{grid-column:span 4;background:linear-gradient(135deg,var(--p),var(--p2));color:#fff;border:0}.kp button:active{transform:scale(.95)}</style>');
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const P=s=>{const a=s.split('-').map(Number);return new Date(a[0],a[1]-1,a[2])};
let ex='',dn=false,dg=true;
const OPS='+−×÷^';
function ev(s){
 if(!/^(?:[0-9+−×÷^%().π]|sin\(|cos\(|tan\(|log\(|ln\(|√\()+$/.test(s))return NaN;
 const t=s.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/\^/g,'**').replace(/π/g,'('+Math.PI+')').replace(/%/g,'/100').replace(/√\(/g,'Q(').replace(/sin\(/g,'S(').replace(/cos\(/g,'K(').replace(/tan\(/g,'N(').replace(/log\(/g,'G(').replace(/ln\(/g,'L('),r=dg?Math.PI/180:1;
 try{return new Function('Q','S','K','N','G','L','return ('+t+')')(Math.sqrt,x=>Math.sin(x*r),x=>Math.cos(x*r),x=>Math.tan(x*r),Math.log10,Math.log)}catch(e){return NaN}
}
function disp(){const r=ev(ex);$('#ex').textContent=ex||'0';if(!ex)$('#rs').textContent='0';else if(isFinite(r))$('#rs').textContent=String(+r.toPrecision(12))}
function tgd(b){dg=!dg;b.textContent=dg?'DEG':'RAD';disp()}
function kp(k){
 if(k=='C'){ex='';dn=false}
 else if(k=='⌫'){ex=ex.replace(/(sin\(|cos\(|tan\(|log\(|ln\(|√\(|.)$/,'');dn=false}
 else if(k=='='){const r=ev(ex);if(isFinite(r)){ex=String(+r.toPrecision(12)).replace('-','−');dn=true}}
 else{
  const op=OPS.includes(k)||k=='%';
  if(dn&&!op)ex='';
  dn=false;
  if(ex==''&&op&&k!='−')return;
  if(OPS.includes(k)&&OPS.includes(ex.slice(-1))&&ex.length>1)ex=ex.slice(0,-1);
  if(/[0-9.)π%]$/.test(ex)&&/^(\(|sin|cos|tan|log|ln|√|π)/.test(k))ex+='×';
  else if(/[)π%]$/.test(ex)&&/^[0-9.]$/.test(k))ex+='×';
  ex+=k;
 }
 disp();
}
const KX=sci=>()=>{
 ex='';dn=false;
 const B=(k,c)=>`<button class="${c||''}" onclick="kp('${k}')">${k}</button>`;
 return `<div class="disp"><small id="ex">0</small><b id="rs">0</b></div>`
 +(sci?`<div class="kp k5"><button class="op" onclick="tgd(this)">${dg?'DEG':'RAD'}</button>${['sin(','cos(','tan(','^','log(','ln(','√(','π'].map(k=>B(k,'op')).join('')}</div>`:'')
 +`<div class="kp">${['C','⌫','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','(',')'].map(k=>B(k,/[0-9.]/.test(k)?'':'op')).join('')}<button class="eq" onclick="kp('=')">=</button></div>`;
};
const _show=show;
show=function(k){
 const c=C[k]();
 if(!c.x)return _show(k);
 cur=k;
 $('#app').innerHTML=`<div class="bar"><button onclick="home()">←</button><b>${c.n}</b><span></span></div>${c.x()}`;
 disp();
};
const old=Object.assign({},C);
Object.keys(C).forEach(k=>delete C[k]);
C.calc=()=>({i:'🔢',n:T('कैलकुलेटर','Calculator'),x:KX(0)});
C.sci=()=>({i:'🔬',n:T('साइंटिफ़िक','Scientific'),x:KX(1)});
Object.assign(C,old);
Object.assign(C,{
 disc:()=>({i:'🏷️',n:T('छूट (Discount)','Discount'),f:[['p',T('मूल कीमत (₹)','Original price (₹)'),1000],['d',T('छूट (%)','Discount (%)'),20]],c:v=>{if(!(v.p>=0&&v.d>=0))return '';const s=v.p*v.d/100;return R([[T('आपको देना है','You pay'),'₹'+f(v.p-s)],[T('बचत','You save'),'₹'+f(s)]],true)}}),
 intr:()=>({i:'💰',n:T('ब्याज','Interest'),f:[['p',T('मूलधन (₹)','Principal (₹)'),100000],['r',T('दर (% सालाना)','Rate (% per year)'),7],['y',T('समय (साल)','Time (years)'),3],['n',T('ब्याज जुड़ना','Compounding'),'1','s',[['0',T('साधारण ब्याज','Simple')],['1',T('सालाना','Yearly')],['2',T('छमाही','Half-yearly')],['4',T('तिमाही','Quarterly')],['12',T('मासिक','Monthly')]]]],c:v=>{const n=+v.n;if(!(v.p>0&&v.r>=0&&v.y>0))return '';const A=n?v.p*Math.pow(1+v.r/100/n,n*v.y):v.p*(1+v.r*v.y/100);return R([[T('कुल राशि','Maturity amount'),'₹'+f(A)],[T('ब्याज','Interest'),'₹'+f(A-v.p)],[T('मूलधन','Principal'),'₹'+f(v.p)]],true)}}),
 bmi:()=>({i:'🏃',n:'BMI',f:[['w',T('वज़न (kg)','Weight (kg)'),65],['h',T('ऊँचाई (cm)','Height (cm)'),170]],c:v=>{if(!(v.w>0&&v.h>0))return '';const b=v.w/Math.pow(v.h/100,2),k=b<18.5?T('कम वज़न','Underweight'):b<25?T('सामान्य','Normal'):b<30?T('अधिक वज़न','Overweight'):T('मोटापा','Obese');return R([['BMI',f(b)],[T('श्रेणी','Category'),k],[T('नोट','Note'),T('सिर्फ़ जानकारी, चिकित्सा सलाह नहीं','Info only, not medical advice')]],true)}}),
 dd:()=>({i:'📅',n:T('तारीख़ों का अंतर','Date difference'),f:[['a',T('से','From'),iso(new Date()),'d'],['b',T('तक','To'),iso(new Date(Date.now()+30*864e5)),'d']],c:v=>{if(!v.a||!v.b)return '';let A=P(v.a),B=P(v.b);if(A>B)[A,B]=[B,A];const n=Math.round((B-A)/864e5);let y=B.getFullYear()-A.getFullYear(),m=B.getMonth()-A.getMonth(),d=B.getDate()-A.getDate();if(d<0){m--;d+=new Date(B.getFullYear(),B.getMonth(),0).getDate()}if(m<0){y--;m+=12}return R([[T('कुल दिन','Total days'),n],[T('हफ़्ते','Weeks'),f(n/7)],[T('अंतर','Difference'),y+T(' साल ',' y ')+m+T(' महीने ',' m ')+d+T(' दिन',' d')]],true)}}),
 split:()=>({i:'🍽️',n:T('बिल बाँटना','Split bill'),f:[['b',T('बिल (₹)','Bill (₹)'),1500],['t',T('टिप (%)','Tip (%)'),0],['n',T('कितने लोग','People'),4]],c:v=>{if(!(v.b>=0&&v.t>=0&&v.n>=1))return '';const t=v.b*(1+v.t/100);return R([[T('प्रति व्यक्ति','Per person'),'₹'+f(t/v.n)],[T('कुल','Total'),'₹'+f(t)]],true)}})
});
home();
