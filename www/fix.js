function pctFix(s){
 let m;
 while((m=/([0-9.]+)%/.exec(s))){
  const i=m.index,j=i+m[0].length,op=s[i-1];
  let done=false;
  if(op=='+'||op=='−'){
   let st=0,d=0;
   for(let q=i-2;q>=0;q--){const c=s[q];if(c==')')d++;else if(c=='('){if(d==0){st=q+1;break}d--}}
   const L=s.slice(st,i-1);
   if(L&&/[0-9.)π]$/.test(L)){s=s.slice(0,st)+'(('+L+')'+op+'('+L+')×'+m[1]+'÷100)'+s.slice(j);done=true}
  }
  if(!done)s=s.slice(0,i)+'('+m[1]+'÷100)'+s.slice(j);
 }
 return s;
}
ev=function(s){
 if(!/^(?:[0-9+−×÷^%().π]|sin\(|cos\(|tan\(|log\(|ln\(|√\()+$/.test(s))return NaN;
 s=pctFix(s);
 const Z=[],re=/[0-9.]+|sin\(|cos\(|tan\(|log\(|ln\(|√\(|[+−×÷^%()π]/g;let m;
 while((m=re.exec(s)))Z.push(m[0]);
 let i=0;const k=dg?Math.PI/180:1,sn=y=>Math.abs(y)<1e-12?0:y;
 const F={'sin(':x=>sn(Math.sin(x*k)),'cos(':x=>sn(Math.cos(x*k)),'tan(':x=>Math.abs(Math.cos(x*k))<1e-12?Infinity:Math.tan(x*k),'log(':Math.log10,'ln(':Math.log,'√(':Math.sqrt};
 const Cl=v=>{if(Z[i]==')')i++;return v};
 const A=()=>{const t=Z[i++];if(t===undefined)return NaN;if(t=='π')return Math.PI;if(t=='(')return Cl(E());if(F[t])return F[t](Cl(E()));return /^[0-9.]+$/.test(t)&&(t.match(/\./g)||[]).length<2?parseFloat(t):NaN};
 const Po=()=>{let v=A();while(Z[i]=='%'){i++;v/=100}return v};
 const Pw=()=>{const b=Po();if(Z[i]=='^'){i++;return Math.pow(b,U())}return b};
 const U=()=>Z[i]=='−'?(i++,-U()):(Z[i]=='+'?(i++,U()):Pw());
 const Tm=()=>{let v=U();while(Z[i]=='×'||Z[i]=='÷'){const o=Z[i++],w=U();v=o=='×'?v*w:v/w}return v};
 const E=()=>{let v=Tm();while(Z[i]=='+'||Z[i]=='−'){const o=Z[i++],w=Tm();v=o=='+'?v+w:v-w}return v};
 const v=E();
 return i<Z.length?NaN:v;
};
const fmtN=v=>{let s=String(+v.toPrecision(12));if(/e/.test(s))s=s.replace(/e\+?(-?)(\d+)/,(a,g,d)=>'×10^'+(g?'−':'')+d);return s.replace('-','−')};
const fu=n=>isFinite(n)?(+n.toPrecision(7)).toLocaleString('en-IN',{maximumFractionDigits:12}):'-';
const _k4=kp;
kp=function(k){
 if(k=='='){
  const r=ev(ex);
  if(isFinite(r)){
   const v=fmtN(r);
   if(/[+−×÷^%(]/.test(ex)){HS.unshift({e:ex,r:v});HS=HS.slice(0,30);try{localStorage.setItem('hs',JSON.stringify(HS))}catch(e){}}
   ex=v;dn=true;
  }
  disp();return;
 }
 if(k=='−'&&/[×÷^]$/.test(ex)){ex+='−';dn=false;disp();return}
 _k4(k);
};
const _d4=disp;
disp=function(){
 _d4();
 const s=$('#rs');
 if(!s)return;
 const r=ev(ex);
 if(ex&&isFinite(r))s.textContent=fmtN(r);
 if(!ex||s.textContent==ex)s.textContent='';
};
