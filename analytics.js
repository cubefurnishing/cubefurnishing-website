/* Google Analytics 4 for cubefurnishing.com */
(function(){
  var ID='G-05DSK83EX8';
  
  var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
  window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
  gtag('js',new Date());gtag('config',ID);
  function ev(name,p){try{gtag('event',name,p||{});}catch(e){}}
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a,button');if(!a)return;
    var h=a.getAttribute('href')||'',label=(a.textContent||'').trim().slice(0,80),page=location.pathname;
    if(/wa\.me|api\.whatsapp|whatsapp:/.test(h)){var m=decodeURIComponent((h.split('text=')[1]||'')).match(/design ([^.]+)/);ev('whatsapp_click',{link_text:label,page_path:page,design:m?m[1]:undefined});}
    else if(h.indexOf('tel:')===0)ev('call_click',{page_path:page});
    else if(/^\/order(\b|#|$)/.test(h))ev('order_online_click',{link_text:label,page_path:page});
    else if(/^\/book-measurement-visit/.test(h))ev('book_visit_click',{page_path:page});
    else if(/google\.[^/]+\/maps|maps\.app\.goo|goo\.gl\/maps/.test(h))ev('directions_click',{page_path:page});
    else if(a.classList&&a.classList.contains('dzb'))ev('view_design',{design:a.dataset.n,page_path:page});
  },true);
})();
