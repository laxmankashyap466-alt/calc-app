const AD={app:'ca-app-pub-3940256099942544~3347511713',banner:'ca-app-pub-3940256099942544/6300978111',test:true};
document.head.insertAdjacentHTML('beforeend','<style>body{padding-bottom:calc(40px + var(--adh,0px))}</style>');
(function(){
 const P=()=>window.Capacitor&&(P.c=P.c||Capacitor.registerPlugin('AdMob'));
 const setH=h=>document.documentElement.style.setProperty('--adh',h+'px');
 let ready=false,made=false,on=false,busy=false;
 async function sync(){
  if(busy||!ready)return;
  busy=true;
  const w=!document.querySelector('.nf');
  try{
   if(w&&!on){
    if(!made){await P().showBanner({adId:AD.banner,adSize:'ADAPTIVE_BANNER',position:'BOTTOM_CENTER',margin:0,isTesting:AD.test});made=true}
    else await P().resumeBanner();
   }else if(!w&&on){await P().hideBanner();setH(0)}
  }catch(e){}
  on=w;busy=false;
  if(w!==!document.querySelector('.nf'))sync();
 }
 (async()=>{
  try{
   if(!P())return;
   P().addListener('bannerAdSizeChanged',s=>setH(s.height||0));
   await P().initialize();try{const ci=await P().requestConsentInfo();if(ci.isConsentFormAvailable&&ci.status==='REQUIRED')await P().showConsentForm()}catch(e){}
   ready=true;sync();
  }catch(e){}
 })();
 new MutationObserver(sync).observe(document.getElementById('app'),{childList:true});
})();
