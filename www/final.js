(function(){
 const add=(e,r)=>{
  if(HS[0]&&HS[0].e==e&&HS[0].r==r)return;
  HS.unshift({e:e,r:r});HS=HS.slice(0,50);
  try{localStorage.setItem('hs',JSON.stringify(HS))}catch(x){}
 };
 const _k=kp;
 kp=function(k){
  const before=ex;
  _k(k);
  if(k=='='&&dn&&before&&before!==ex&&/[+−×÷^%(]|sin\(|cos\(|tan\(|log\(|ln\(|√\(/.test(before))add(before,ex);
 };
})();
show('calc');
