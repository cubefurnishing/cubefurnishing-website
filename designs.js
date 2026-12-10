(()=>{const d=document.getElementById('dzd');if(!d)return;const s=d.querySelector('#dzs'),r=d.querySelector('#dzr'),t=d.querySelector('#dzt'),w=d.querySelector('#dzw'),p=d.querySelector('.dzp'),prod=d.dataset.product||'';
document.querySelectorAll('.dzb[data-full]').forEach(b=>b.addEventListener('click',()=>{const n=b.dataset.n;t.textContent='Design: '+n;s.src=b.dataset.full;s.alt=prod+' design '+n;if(b.dataset.room){r.hidden=false;r.src=b.dataset.room;r.alt=prod+', design '+n+', fitted in a room';p.classList.remove('one')}else{r.hidden=true;r.removeAttribute('src');p.classList.add('one')}w.href='https://wa.me/919727596969?text='+encodeURIComponent('Hello Cube Furnishing, I would like a quote for '+prod+', design '+n+'.');d.showModal()}));
d.querySelector('.dzx').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d)d.close()})})();
(()=>{const sec=document.querySelector('section.dz');if(!sec)return;
const groups=[...sec.querySelectorAll('details.dzgrp')],nav=sec.querySelector('.dznav');
const ev=(n,p)=>{try{window.gtag&&gtag('event',n,p)}catch(e){}};
const mark=id=>{if(nav)nav.querySelectorAll('a').forEach(a=>a.setAttribute('aria-current',a.dataset.g===id?'true':'false'))};
const openOnly=(g,scroll)=>{groups.forEach(x=>{if(x!==g)x.open=false});g.open=true;mark(g.id);if(scroll){const y=g.getBoundingClientRect().top+scrollY-90;scrollTo({top:y,behavior:'smooth'})}};
groups.forEach(g=>g.addEventListener('toggle',()=>{if(g.open){groups.forEach(x=>{if(x!==g&&x.open)x.open=false});mark(g.id);ev('view_design_group',{group:g.querySelector('summary span')?.textContent||g.id,page_path:location.pathname})}}));
if(nav)nav.addEventListener('click',e=>{const a=e.target.closest('a[data-g]');if(!a)return;e.preventDefault();const g=document.getElementById(a.dataset.g);if(g){openOnly(g,true);try{history.replaceState(null,'','#'+g.id)}catch(e){}}});
sec.querySelectorAll('.dzmore').forEach(b=>b.addEventListener('click',()=>{const u=b.parentElement.querySelector('ul.cut');if(u)u.classList.remove('cut');b.hidden=true;ev('show_all_designs',{group:b.parentElement.querySelector('summary span')?.textContent||'all',page_path:location.pathname})}));
const h=location.hash.slice(1),t=h&&document.getElementById(h);if(t&&t.classList.contains('dzgrp'))openOnly(t,true);
})();
(()=>{let c;try{c=new URLSearchParams(location.search).get('design')}catch(e){}if(!c)return;const k=c.toUpperCase().replace(/[^A-Z0-9]/g,'');
const b=[...document.querySelectorAll('.dzb')].find(x=>(x.dataset.n||'').toUpperCase().replace(/[^A-Z0-9]/g,'')===k);if(!b)return;
const g=b.closest('details');if(g){document.querySelectorAll('section.dz details.dzgrp').forEach(x=>{if(x!==g)x.open=false});g.open=true}
const u=b.closest('ul.cut');if(u){u.classList.remove('cut');const m=u.parentElement.querySelector('.dzmore');if(m)m.hidden=true}
b.style.outline='3px solid #f0a35e';b.style.outlineOffset='2px';setTimeout(()=>{b.scrollIntoView({block:'center'});if(b.dataset.full)b.click()},300)})();
