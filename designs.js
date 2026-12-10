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
/* paging: a few designs at a time with Prev / Next; closing a group takes it back to page 1 */
const PER=matchMedia('(min-width:900px)').matches?12:8;
const SWIPE=matchMedia('(max-width:700px)').matches;
sec.querySelectorAll('.dzgrp').forEach(g=>{const u=g.querySelector('ul.dzg');if(!u)return;const li=[...u.children],n=Math.ceil(li.length/PER);const old=g.querySelector('.dzmore');if(old)old.remove();u.classList.remove('cut');
  if(SWIPE&&li.length>4){ /* phones: swipe sideways through the designs */
    const nm=g.querySelector('summary span')?.textContent||'designs',tot=li.length;u.classList.add('dzsw');
    const bar=document.createElement('div');bar.className='dzswb';bar.innerHTML='<span aria-live="polite"></span><button type="button" class="dzar" aria-label="Previous designs">‹</button><button type="button" class="dzar" aria-label="Next designs">›</button><button type="button" class="dzall">See all</button>';u.before(bar);
    const [lab,pv,nx,all]=bar.children;const step=()=>u.clientWidth*.9;
    const upd=()=>{if(!u.classList.contains('dzsw')){lab.textContent=tot+' designs';return}const cw=(li[0].offsetWidth||1)+10,col=Math.round(u.scrollLeft/cw),per=2*Math.max(1,Math.floor((u.clientWidth+10)/cw));const a=Math.min(tot,col*2+1),b=Math.min(tot,col*2+per);lab.textContent=a+'–'+b+' of '+tot+' · swipe';pv.disabled=u.scrollLeft<5;nx.disabled=u.scrollLeft+u.clientWidth>=u.scrollWidth-5};
    let t;u.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(upd,60)},{passive:true});
    pv.onclick=()=>u.scrollBy({left:-step(),behavior:'smooth'});nx.onclick=()=>{u.scrollBy({left:step(),behavior:'smooth'});ev('design_swipe',{group:nm,page_path:location.pathname})};
    const mode=grid=>{u.classList.toggle('dzsw',!grid);pv.hidden=nx.hidden=grid;all.textContent=grid?'Show as a row':'See all';u.scrollLeft=0;upd()};
    all.onclick=()=>{const grid=u.classList.contains('dzsw');mode(grid);if(grid)ev('show_all_designs',{group:nm,page_path:location.pathname});else{const y=g.getBoundingClientRect().top+scrollY-90;if(y<scrollY)scrollTo({top:y})}};
    u._go=i=>{mode(false);const x=li[i];if(x)u.scrollLeft=x.offsetLeft-u.offsetLeft-8;upd()};
    if(g.tagName==='DETAILS')g.addEventListener('toggle',()=>{if(g.open)requestAnimationFrame(upd);else mode(false)});requestAnimationFrame(upd);return}
  if(n<2)return;const nm=g.querySelector('summary span')?.textContent||'designs';
  const pg=document.createElement('div');pg.className='dzpg';pg.innerHTML='<button type="button" class="dzp" aria-label="Previous designs">‹ Prev</button><span aria-live="polite"></span><button type="button" class="dzp" aria-label="Next designs">Next ›</button>';u.after(pg);
  const [pv,lab,nx]=pg.children;let cur=1;
  const go=(p,scroll)=>{cur=Math.max(1,Math.min(n,p));li.forEach((x,i)=>x.hidden=!(i>=(cur-1)*PER&&i<cur*PER));lab.textContent='Page '+cur+' of '+n;pv.disabled=cur===1;nx.disabled=cur===n;
    if(scroll){const y=(g.tagName==='DETAILS'?g:u).getBoundingClientRect().top+scrollY-90;if(y<scrollY)scrollTo({top:y,behavior:'smooth'})}};
  pv.onclick=()=>{go(cur-1,1);ev('design_page',{group:nm,page:cur,page_path:location.pathname})};nx.onclick=()=>{go(cur+1,1);ev('design_page',{group:nm,page:cur,page_path:location.pathname})};
  u._go=i=>go(Math.floor(i/PER)+1);go(1);
  if(g.tagName==='DETAILS')g.addEventListener('toggle',()=>{if(!g.open)go(1)});
});
const h=location.hash.slice(1),t=h&&document.getElementById(h);if(t&&t.classList.contains('dzgrp'))openOnly(t,true);
})();
(()=>{let c;try{c=new URLSearchParams(location.search).get('design')}catch(e){}if(!c)return;const k=c.toUpperCase().replace(/[^A-Z0-9]/g,'');
const b=[...document.querySelectorAll('.dzb')].find(x=>(x.dataset.n||'').toUpperCase().replace(/[^A-Z0-9]/g,'')===k);if(!b)return;
const g=b.closest('details');if(g){document.querySelectorAll('section.dz details.dzgrp').forEach(x=>{if(x!==g)x.open=false});g.open=true}
const u=b.closest('ul.dzg');if(u&&u._go)u._go([...u.children].indexOf(b.closest('li')))
b.style.outline='3px solid #f0a35e';b.style.outlineOffset='2px';setTimeout(()=>{b.scrollIntoView({block:'center'});if(b.dataset.full)b.click()},300)})();
