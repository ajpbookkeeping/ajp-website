/* Google Analytics 4, loaded only after the visitor accepts.
   Until GA_ID is set to a real Measurement ID, this file does nothing. */
(function(){
  var GA_ID='G-XXXXXXXXXX';
  if(!/^G-[A-Z0-9]{6,}$/.test(GA_ID)||GA_ID==='G-XXXXXXXXXX')return;
  var KEY='ajp-analytics-consent';
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function load(){
    var s=document.createElement('script');
    s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;
    document.head.appendChild(s);
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){dataLayer.push(arguments)};
    gtag('js',new Date());gtag('config',GA_ID,{anonymize_ip:true});
  }
  var c=get();
  if(c==='yes'){load();return}
  if(c==='no')return;
  var bar=document.createElement('div');
  bar.className='consent';bar.setAttribute('role','region');bar.setAttribute('aria-label','Cookie notice');
  bar.innerHTML='<p>This site uses Google Analytics cookies to count visits and see which pages are useful. No personal details are collected, and nothing is sold or shared for advertising.</p>'+
    '<div class="consent-btns"><button type="button" class="cta" data-v="yes">Accept</button><button type="button" class="consent-no" data-v="no">Decline</button></div>';
  bar.addEventListener('click',function(e){
    var v=e.target.getAttribute&&e.target.getAttribute('data-v');if(!v)return;
    set(v);bar.remove();if(v==='yes')load();
  });
  document.body.appendChild(bar);
})();
