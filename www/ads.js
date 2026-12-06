const AD={app:'ca-app-pub-3940256099942544~3347511713',banner:'ca-app-pub-3940256099942544/6300978111',test:true,debug:true};
document.head.insertAdjacentHTML('beforeend','<style>body{padding-bottom:calc(40px + var(--adh,0px))}#adst{position:fixed;left:8px;top:calc(env(safe-area-inset-top) + 4px);z-index:99;font:11px monospace;color:#facc15;background:#000a;padding:3px 6px;border-radius:6px;max-width:90vw;pointer-events:none}</style>');
(function(){
 const st=m=>{if(!AD.debug)return;let e=document.getElementById('adst');if(!e){e=document.createElement('div');e.id='adst';document.body.appendChild(e)}e.textContent='Ad: '+m};
 const er=x=>{try{return x&&x.message?x.message:JSON.stringify(x)}catch(_){return String(x)}};
 const P=()=>window.Capacitor&&(P.c=P.c||Capacitor.registerPlugin('AdMob'));
 const setH=h=>document.documentElement.style.setProperty('--adh',h+'px');
 let ready=false,made=false,on=false,busy=false;
 async function sync(){
  if(busy||!ready)return;
  busy=true;
  const w=!document.querySelector('.nf');
  try{
   if(w&&!on){
    st('loading banner...');
    if(!made){await P().showBanner({adId:AD.banner,adSize:'ADAPTIVE_BANNER',position:'BOTTOM_CENTER',margin:0,isTesting:AD.test});made=true}
    else await P().resumeBanner();
    st('banner requested');
   }else if(!w&&on){await P().hideBanner();setH(0);st('hidden on calculator')}
  }catch(e){st('show error: '+er(e))}
  on=w;busy=false;
  if(w!==!document.querySelector('.nf'))sync();
 }
 (async()=>{
  try{
   if(!window.Capacitor){st('no Capacitor');return}
   st('native='+(Capacitor.isNativePlatform?Capacitor.isNativePlatform():'?'));
   const a=P();
   a.addListener('bannerAdLoaded',()=>st('banner loaded'));
   a.addListener('bannerAdFailedToLoad',e=>st('banner failed '+er(e)));
   a.addListener('bannerAdSizeChanged',s=>setH(s.height||0));
   await a.initialize();
   st('init ok');
   ready=true;sync();
   (async()=>{try{const ci=await a.requestConsentInfo();if(ci.isConsentFormAvailable&&ci.status==='REQUIRED')await a.showConsentForm()}catch(e){}})();
  }catch(e){st('init error: '+er(e))}
 })();
 new MutationObserver(sync).observe(document.getElementById('app'),{childList:true});
})();
