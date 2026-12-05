/* Cube Furnishing FAQ chat. Answers common questions from site content; anything else goes to WhatsApp. No data is stored or sent anywhere. */
(()=>{
if(window.__cfchat)return;window.__cfchat=1;
const WA='919727596969',TEL='+919727596969',MAP='https://maps.google.com/?cid=15455004881773516316';
const wa=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent('Hello Cube Furnishing, '+t);
const L=(t,h,ext)=>({t,h,ext});
const CALC=[L('Curtain price calculator','/curtain-price-calculator'),L('Blinds price calculator','/blinds-price-calculator')];
const WAQ=q=>L('Ask on WhatsApp',wa(q),1);

/* Each topic: words that trigger it (English, Hinglish, Gujarati in Latin letters), the reply, and buttons. */
const T=[
{id:'hi',k:['hi','hello','hey','namaste','namaskar','kem cho','good morning','good evening','jai shree krishna','hii'],a:'Hello! How can we help you today? Tap a topic below or type your question.',menu:1},
{id:'thanks',k:['thank','thanks','thx','dhanyavad','aabhar','ok thanks','great'],a:'You\'re welcome! If you need anything else, just ask here or message us on WhatsApp.',b:[WAQ('I have a question.')]},
{id:'install',w:2,k:['install','installation','fitting','fit kar','lagana','lagwana','lagavu','fitting charge','installation charge'],a:'Installation is charged separately. Our price calculators already include an approximate installation cost in the estimate, so you can see a rough total.',b:[...CALC,WAQ('I want to know about installation.')]},
{id:'measure',w:2,k:['measure','measurement','naap','nap','maap','map lena','site visit','home visit','visit my home','visit home','come to my','ghar aa','ghare aav','visit kar','inspection'],a:'Usually you first visit our showroom to choose fabrics and designs, then our team visits your home or office to take exact measurements. Depending on your requirement, we can plan the visit with you on WhatsApp.',b:[L('Book a visit on WhatsApp',wa('I would like to book a measurement visit.'),1),L('Showroom address','#addr')]},
{id:'days',w:2,k:['how many days','how long','kitne din','ketla divas','ketla din','delivery time','when ready','how much time','kitna time','ketlo time','ketlo samay','kab tak','kab milega','ready','time lagega','time lage','days'],a:'Curtains and blinds usually take about 7 to 15 days, depending on fabric availability and the work involved. Ask us on WhatsApp for the time for your order.',b:[WAQ('How many days will my order take?')]},
{id:'warranty',w:2,k:['warranty','warrenty','guarantee','garanti','guaranty'],a:'Manual curtain tracks come with a lifetime warranty. Motors carry a 5-year warranty and are made in India. Other motorized parts are covered depending on usage.',b:[L('Motorized curtains','/products/motorized-curtains'),L('Motorized blinds','/products/motorized-blinds')]},
{id:'pay',w:2,k:['payment','pay','upi','gpay','google pay','phonepe','paytm','card','credit card','debit card','cash','emi','installment'],a:'We accept UPI, card and cash.',b:[WAQ('I have a question about payment.')]},
{id:'price',w:2,k:['price','prices','rate','rates','cost','kitna','kitne','kitni','kimat','keemat','kimmat','bhav','bhaav','ketla','ketlu','ketli','charges','charge','quote','quotation','estimate','budget','per sq','per meter','per feet','sasta','cheap','expensive','mehenga'],a:'Prices depend on your window size and the fabric or material you choose. You can check an estimate in seconds with our price calculators, or send your measurements or a photo on WhatsApp for an exact quote.',b:[...CALC,L('Get a quote on WhatsApp',wa('I would like a quote. My measurements are: '),1)]},
{id:'offer',w:2,k:['offer','discount','sale','50%','50 %','fifty','off','scheme','deal','limited','limited period'],a:'Limited period offer: flat 50% off on full home furnishing (curtains, sofa, mattress, wallpaper, blinds and more), with free home delivery. Ask us on WhatsApp for details before the offer ends.',b:[L('Ask about the offer',wa('I would like to know about the 50% home furnishing offer.'),1),L('Watch the offer video','/#showroom')]},
{id:'time',k:['timing','timings','time','open','close','closed','hours','kab khula','khula','kab band','kyare','khulo','sunday','ravivar','today open','holiday'],a:'',dyn:'time',b:[L('Showroom address','#addr'),L('Call us','tel:'+TEL,1)]},
{id:'tour',w:1.5,k:['showroom photo','showroom photos','showroom video','showroom videos','showroom tour','tour','inside','inside showroom','see showroom','show room photo','photos of showroom','video of showroom'],a:'Take a look inside our Vasna-Bhayli showroom: photos and short videos of our curtain fabrics, blinds, sofa fabrics, wallpaper and flooring collections.',b:[L('Showroom photos and videos','/#showroom'),L('Get directions',MAP,1),L('Book a visit on WhatsApp',wa('I would like to visit your showroom.'),1)]},
{id:'addr',k:['address','where','location','located','showroom','shop','store','kaha','kahan','kya che','kya chhe','kyan','map','directions','route','reach'],a:'Our showroom is at FF-117, K P Landmark, Vasna-Bhayli Main Road, Vadodara 391410, Gujarat.',b:[L('Open in Google Maps',MAP,1),L('Showroom timings','#time'),L('Showroom photos and videos','/#showroom'),L('Call us','tel:'+TEL,1)]},
{id:'area',k:['area','areas','serve','service area','deliver to','do you come','available in','outside vadodara','city','bharuch','anand','nadiad','halol','godhra','dahej','ankleshwar','padra','karjan','dabhoi','savli','vasad','khambhat','rajpipla','kevadia','gotri','alkapuri','akota','manjalpur','sevasi','bhayli','vasna','sama','harni','gorwa','makarpura','tandalja','atladara','karelibaug','subhanpura','fatehgunj','waghodia'],a:'We serve all of Vadodara, including Bhayli, Vasna-Bhayli, Gotri, Sevasi, Alkapuri, Akota, Manjalpur, Sama and more, plus towns within about 100 km such as Bharuch, Ankleshwar, Anand, Nadiad, Halol, Godhra, Padra and Dabhoi.',b:[L('See all areas','/areas/'),WAQ('Do you serve my area? My area is: ')]},
{id:'commercial',w:1.5,k:['office','hotel','hospital','cafe','restaurant','gym','school','commercial','project','bulk','corporate','clinic','showroom project','builder'],a:'Yes, we furnish offices, hotels, cafes, restaurants, gyms and hospitals too, with blinds, curtains, wallpaper and specialised flooring.',b:[L('See our work','/our-work'),L('Discuss a project on WhatsApp',wa('I have a commercial project.'),1)]},
{id:'sleepwell',k:['sleepwell','sleep well'],a:'Yes, Cube Furnishing is an authorised Sleepwell dealer in Vadodara. We also offer coir, latex, orthopedic, foam and spring mattresses.',b:[L('See mattresses','/collections/mattresses')]},
{id:'motor',k:['motor','motorized','motorised','remote','automatic','alexa','smart','app control','wifi'],a:'We fit motorized curtains and blinds with remote, mobile app, Wi-Fi and Alexa control. Motors carry a 5-year warranty and are made in India.',b:[L('Motorized curtains','/products/motorized-curtains'),L('Motorized blinds','/products/motorized-blinds')]},
{id:'outdoor',k:['outdoor','balcony','terrace','pvc','bamboo','rain','sun shade','chik','chick'],a:'For balconies and terraces we make outdoor PVC, bamboo and roller blinds that protect from sun and rain.',b:[L('See outdoor blinds','/collections/outdoor-blinds')]},
{id:'curtain',k:['curtain','curtains','parda','pardaa','parde','pardo','drape','drapes','sheer','blackout','eyelet','pleat','arabian','astar','lining'],a:'We make curtains to measure: Arabian / 3 pleat, eyelet, Roman and sheer styles, in blackout, linen-look, velvet and printed fabrics, with lining (astar) and motorized options.',b:[L('See curtains','/collections/curtains-drapes'),CALC[0]]},
{id:'blind',k:['blind','blinds','zebra','roller','venetian','wooden blind','honeycomb','vertical','roman blind','shade','shades'],a:'We make roller, zebra, wooden, Venetian, honeycomb, Roman and vertical blinds, plus outdoor PVC and bamboo blinds, with motorized options.',b:[L('See blinds','/collections/blinds-shades'),CALC[1]]},
{id:'wall',k:['wallpaper','wall paper','wall','3d wall','mural','panel'],a:'We supply and fit wallpaper for homes and offices, including textured, printed, 3D and custom mural designs.',b:[L('See wallpaper','/collections/wallpaper')]},
{id:'floor',k:['floor','flooring','carpet','carpets','vinyl','laminate','wooden floor','tile','rug','wonderfloor','armstrong','polyflor','mat'],a:'We supply and install flooring and carpets: vinyl, wood-look planks, carpet tiles and specialised hospital flooring, including Wonderfloor, Armstrong and Polyflor ranges.',b:[L('See flooring','/collections/flooring-carpets')]},
{id:'mattress',k:['mattress','mattresses','gadda','gadde','gaddi','godadu','bed','pillow'],a:'We sell mattresses as an authorised Sleepwell dealer, along with coir, latex, orthopedic, foam and spring mattresses.',b:[L('See mattresses','/collections/mattresses')]},
{id:'sofa',k:['sofa','sofa fabric','upholstery','fabric','cushion','chair','recliner','sofa repair','sofa cover'],a:'We offer sofa fabrics and upholstery, including making and re-covering sofas, in a wide range of fabrics and colours.',b:[L('See sofa and upholstery','/collections/sofa-upholstery')]},
{id:'net',k:['mosquito','net','jali','jaali','partition','pleated net'],a:'We make mosquito nets for windows and doors, including pleated nets, and partitions.',b:[L('See mosquito nets','/collections/mosquito-nets-partitions')]},
{id:'products',k:['product','products','what do you sell','items','range','collection','catalogue','catalog','samples','sample','design','designs'],a:'We supply and install curtains, blinds, wallpaper, sofa fabrics and upholstery, mattresses (authorised Sleepwell dealer), flooring and carpets, and mosquito nets and partitions.',b:[L('Curtains','/collections/curtains-drapes'),L('Blinds','/collections/blinds-shades'),L('Wallpaper','/collections/wallpaper'),L('Sofa and upholstery','/collections/sofa-upholstery'),L('Mattresses','/collections/mattresses'),L('Flooring','/collections/flooring-carpets'),L('Outdoor blinds','/collections/outdoor-blinds'),L('Mosquito nets','/collections/mosquito-nets-partitions')]},
{id:'work',k:['work','photos','photo','pictures','gallery','video','videos','installed','projects done','portfolio','review','reviews'],a:'See photos and videos of curtains and blinds our team has installed in Vadodara, and watch the story of how Cube Furnishing started.',b:[L('Our work','/our-work'),L('Showroom tour','/#showroom'),L('Our story video','/#story'),L('Customer reviews','/#review')]},
{id:'story',k:['about','story','since','history','established','started','owner','who are you','company','experience','years'],a:'Cube Furnishing started in Vadodara in 2008 and grew into a full home furnishing showroom on Vasna-Bhayli Main Road, with 2,500+ happy customers.',b:[L('Watch our story','/#story')]},
{id:'contact',k:['contact','call','phone','number','mobile','whatsapp','talk','speak','human','person','agent','executive','callback','call back','email'],a:'You can reach us on WhatsApp or call +91 97275 96969. Email: info@cubefurnishing.com.',b:[L('Chat on WhatsApp',wa('I have a question.'),1),L('Call us','tel:'+TEL,1)]}
];
const BY=Object.fromEntries(T.map(x=>[x.id,x]));
const MENU=[['Products','products'],['Price','price'],['Showroom & timings','addr'],['Home visit','measure'],['Areas','area'],['Offer','offer'],['Talk to us','contact']];

function timeText(){
  let d,h,m;try{const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());const g=k=>p.find(x=>x.type===k).value;d=g('weekday');h=+g('hour');m=+g('minute')}catch(e){}
  const base='Monday to Saturday, 9:30 AM to 8:00 PM. Sunday, 9:30 AM to 1:30 PM.';
  if(d===undefined)return 'Our showroom is open '+base;
  const t=h*60+m,close=d==='Sun'?13*60+30:20*60,open=9*60+30;
  const now=t>=open&&t<close?'We are open right now. ':'We are closed right now. ';
  return now+'Showroom hours: '+base;
}
const norm=s=>' '+s.toLowerCase().replace(/[^a-z0-9%ऀ-૿ ]+/g,' ').replace(/\s+/g,' ').trim()+' ';
function match(q){
  const s=norm(q);let best=null,score=0;
  for(const x of T){let sc=0;for(const k of x.k){const kk=' '+k+' ';if(s.includes(kk))sc+=k.length>4?3:2;else if(k.length>4&&s.includes(k))sc+=1}
    if(sc&&x.w)sc*=x.w;
    if(sc>score){score=sc;best=x}}
  return score>=2?best:null;
}

/* ---------- interface ---------- */
const css=`.cfc-btn{position:fixed;left:calc(18px + env(safe-area-inset-left,0px));bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:30;display:flex;align-items:center;gap:8px;min-height:52px;padding:0 20px 0 14px;border-radius:999px;border:2px solid #fff;background:#4a1c56;color:#fff;font:700 .95rem/1.1 "Figtree","Segoe UI",system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(36,19,41,.38)}
.cfc-btn:hover{background:#5d2a6b}.cfc-btn:focus-visible,.cfc-p button:focus-visible,.cfc-p a:focus-visible,.cfc-p input:focus-visible{outline:3px solid #f0a35e;outline-offset:2px}
.cfc-btn svg{width:24px;height:24px;flex:none}
.cfc-p{position:fixed;left:calc(18px + env(safe-area-inset-left,0px));bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:31;width:min(380px,calc(100vw - 36px));height:min(560px,calc(100vh - 110px));display:flex;flex-direction:column;background:#faf7f2;color:#241329;border-radius:14px;overflow:hidden;box-shadow:0 18px 50px rgba(36,19,41,.35),0 0 0 1px rgba(36,19,41,.08);font:15px/1.45 "Figtree","Segoe UI",system-ui,sans-serif}
.cfc-p[hidden]{display:none}
.cfc-h{display:flex;align-items:center;gap:10px;padding:12px 12px 12px 16px;background:#2b1231;color:#fff}
.cfc-h b{display:block;font:600 1rem/1.2 "Poppins","Segoe UI",system-ui,sans-serif}.cfc-h small{display:block;color:#e2d3e8;font-size:.78rem}
.cfc-h div{flex:1;min-width:0}.cfc-x{width:40px;height:40px;border:0;border-radius:8px;background:transparent;color:#fff;font-size:22px;cursor:pointer}.cfc-x:hover{background:rgba(255,255,255,.12)}
.cfc-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
.cfc-m{max-width:88%;padding:10px 13px;border-radius:12px;white-space:pre-line;overflow-wrap:anywhere}
.cfc-b{align-self:flex-start;background:#fff;border:1px solid #e7dfe3;border-bottom-left-radius:4px}
.cfc-u{align-self:flex-end;background:#4a1c56;color:#fff;border-bottom-right-radius:4px}
.cfc-ch{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;max-width:100%}
.cfc-ch a,.cfc-ch button{display:inline-flex;align-items:center;min-height:36px;padding:6px 12px;border-radius:999px;border:1px solid #4a1c56;background:#fff;color:#4a1c56;font:600 .85rem/1.2 "Figtree","Segoe UI",system-ui,sans-serif;text-decoration:none;cursor:pointer}
.cfc-ch a.cfc-wa{background:#1f7a45;border-color:#1f7a45;color:#fff}
.cfc-ch a:hover,.cfc-ch button:hover{background:#f3ecf5}.cfc-ch a.cfc-wa:hover{background:#186338}
.cfc-f{display:flex;gap:8px;padding:10px;border-top:1px solid #e7dfe3;background:#fff}
.cfc-f input{flex:1;min-width:0;min-height:44px;padding:0 12px;border:1px solid #cfc3d4;border-radius:10px;font:16px "Figtree","Segoe UI",system-ui,sans-serif;color:#241329;background:#fff}
.cfc-f button{min-width:64px;min-height:44px;border:0;border-radius:10px;background:#4a1c56;color:#fff;font:700 .9rem "Figtree","Segoe UI",system-ui,sans-serif;cursor:pointer}
.cfc-note{padding:0 12px 8px;background:#fff;color:#5f5266;font-size:.72rem}
@media(max-width:720px){.cfc-btn{min-height:0;width:56px;height:56px;padding:0;justify-content:center;left:calc(14px + env(safe-area-inset-left,0px))}.cfc-btn span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.cfc-p{left:0;right:0;bottom:0;width:100%;height:min(88vh,640px);border-radius:16px 16px 0 0;padding-bottom:env(safe-area-inset-bottom,0px)}}
@media(prefers-reduced-motion:no-preference){.cfc-p:not([hidden]){animation:cfcin .18s ease-out}@keyframes cfcin{from{opacity:0;transform:translateY(12px)}}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>';
const btn=document.createElement('button');btn.type='button';btn.className='cfc-btn';btn.setAttribute('aria-haspopup','dialog');btn.setAttribute('aria-expanded','false');btn.innerHTML=ICON+'<span>Chat with us</span>';
const p=document.createElement('div');p.className='cfc-p';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Chat with Cube Furnishing');
p.innerHTML='<div class="cfc-h"><div><b>Cube Furnishing</b><small>Quick answers · team on WhatsApp</small></div><button type="button" class="cfc-x" aria-label="Close chat">×</button></div><div class="cfc-log" role="log" aria-live="polite"></div><form class="cfc-f"><input type="text" aria-label="Type your question" placeholder="Type your question…" autocomplete="off" maxlength="300"><button type="submit">Send</button></form><div class="cfc-note">Automatic answers. For an exact quote, message us on WhatsApp.</div>';
document.body.append(btn,p);
const log=p.querySelector('.cfc-log'),inp=p.querySelector('input');

function lift(){ /* keep the button above bottom bars (phone quick-action bars) */
  let off=0;for(const el of document.querySelectorAll('.abar,.bnav,.mbar')){const cs=getComputedStyle(el);if(cs.display!=='none'&&cs.visibility!=='hidden'&&cs.position==='fixed'&&!el.hidden){off=Math.max(off,el.getBoundingClientRect().height)}}
  btn.style.bottom=off?`calc(${Math.round(off)+14}px)`:'';btn.style.left='';btn.style.right='';
  if(matchMedia('(max-width:720px)').matches){let top=0;for(const el of document.querySelectorAll('.cfab')){const cs=getComputedStyle(el);if(cs.display!=='none'&&cs.position==='fixed'){const r=el.getBoundingClientRect();if(r.right>innerWidth/2)top=top?Math.min(top,r.top):r.top}}
    if(top){btn.style.left='auto';btn.style.right='calc(21px + env(safe-area-inset-right,0px))';btn.style.bottom=Math.round(innerHeight-top+10)+'px'}}
}
lift();addEventListener('resize',lift);let lq=0;addEventListener('scroll',()=>{if(!lq){lq=1;requestAnimationFrame(()=>{lq=0;lift()})}},{passive:true});addEventListener('load',lift);

function add(cls,text){const d=document.createElement('div');d.className='cfc-m '+cls;d.textContent=text;log.appendChild(d);return d}
function chips(list){
  if(!list||!list.length)return;const w=document.createElement('div');w.className='cfc-ch';
  for(const x of list){
    if(x.topic){const b=document.createElement('button');b.type='button';b.textContent=x.t;b.onclick=()=>{add('cfc-u',x.t);reply(BY[x.topic])};w.appendChild(b);continue}
    if(x.h==='#addr'||x.h==='#time'){const b=document.createElement('button');b.type='button';b.textContent=x.t;b.onclick=()=>{add('cfc-u',x.t);reply(BY[x.h.slice(1)])};w.appendChild(b);continue}
    const a=document.createElement('a');a.href=x.h;a.textContent=x.t;
    if(x.h.startsWith('https://wa.me')){a.className='cfc-wa';a.target='_blank';a.rel='noopener'}else if(x.ext&&x.h.startsWith('http')){a.target='_blank';a.rel='noopener'}
    w.appendChild(a)}
  log.appendChild(w);
}
const menu=()=>MENU.map(([t,topic])=>({t,topic}));
function reply(x,q){
  if(!x){add('cfc-b','Sorry, I don\'t have an answer for that here. Our team can help you directly on WhatsApp.');chips([L('Send this question on WhatsApp',wa(q||'I have a question.'),1),{t:'Show topics',topic:'hi'}]);return end()}
  add('cfc-b',x.dyn==='time'?timeText():x.a);
  chips(x.menu?menu():x.b);
  if(!x.menu)chips([{t:'More topics',topic:'hi'}]);
  end();
}
function end(){requestAnimationFrame(()=>{log.scrollTop=log.scrollHeight})}
let started=false;
function open(){p.hidden=false;btn.hidden=true;btn.setAttribute('aria-expanded','true');
  if(!started){started=true;add('cfc-b','Hello! Welcome to Cube Furnishing, Vadodara. How can we help you today? Tap a topic below or type your question.');chips(menu());}
  setTimeout(()=>{if(matchMedia('(min-width:721px)').matches)inp.focus()},50)}
function close(){p.hidden=true;btn.hidden=false;btn.setAttribute('aria-expanded','false');btn.focus()}
btn.onclick=open;p.querySelector('.cfc-x').onclick=close;
p.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
p.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const q=inp.value.trim();if(!q)return;inp.value='';add('cfc-u',q);setTimeout(()=>reply(match(q),q),250)});
})();
