/* Cube Furnishing FAQ chat. Answers common questions from site content, finds products and design numbers (from /chat-index.json), and passes anything else to WhatsApp.
   Typed questions are never stored or sent anywhere; only the matched topic or product name is counted in Google Analytics. */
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
{id:'install',w:2,k:['install','installation','fitting','fit kar','lagana','lagwana','lagavu','fitting charge','installation charge'],a:'Installation is charged separately. Our price calculators already include an approximate installation cost in the estimate, so you can see a rough total.',b:[L('Curtain & blinds installation','/services/curtain-blinds-installation'),L('Wallpaper installation','/services/wallpaper-installation'),L('Flooring installation','/services/flooring-installation'),...CALC,WAQ('I want to know about installation.')]},
{id:'measure',w:2,k:['measure','measurement','naap','nap','maap','map lena','site visit','home visit','visit my home','visit home','come to my','ghar aa','ghare aav','visit kar','inspection'],a:'Usually you first visit our showroom to choose fabrics and designs, then our team visits your home or office to take exact measurements. You can book the measurement visit online in a minute, or measure the windows yourself with our simple guide.',b:[L('Book a measurement visit','/book-measurement-visit'),L('How to measure','/how-to-measure'),L('Book on WhatsApp',wa('I would like to book a measurement visit.'),1),L('Showroom address','#addr')]},
{id:'days',w:2,k:['how many days','how long','kitne din','ketla divas','ketla din','delivery time','when ready','how much time','kitna time','ketlo time','ketlo samay','kab tak','kab milega','ready','time lagega','time lage','days'],a:'Curtains and blinds usually take about 7 to 15 days, depending on fabric availability and the work involved. Ask us on WhatsApp for the time for your order.',b:[WAQ('How many days will my order take?')]},
{id:'warranty',w:2,k:['warranty','warrenty','guarantee','garanti','guaranty'],a:'Manual curtain tracks come with a lifetime warranty. Motors carry a 5-year warranty and are made in India. Other motorized parts are covered depending on usage.',b:[L('Motorized curtains','/products/motorized-curtains'),L('Motorized blinds','/products/motorized-blinds')]},
{id:'pay',w:2,k:['payment','pay','upi','gpay','google pay','phonepe','paytm','card','credit card','debit card','cash','emi','installment'],a:'We accept UPI, card and cash.',b:[WAQ('I have a question about payment.')]},
{id:'price',w:2,dyn:'price',k:['price','prices','rate','rates','cost','kitna','kitne','kitni','kimat','keemat','kimmat','bhav','bhaav','ketla','ketlu','ketli','charges','charge','quote','quotation','estimate','budget','per sq','per meter','per feet','sasta','cheap','expensive','mehenga'],a:'Prices depend on your window size and the fabric or material you choose. You can check an estimate in seconds with our price calculators, or send your measurements or a photo on WhatsApp for an exact quote.',b:[...CALC,L('Get a quote on WhatsApp',wa('I would like a quote. My measurements are: '),1)]},
{id:'offer',w:2,k:['offer','discount','sale','50%','50 %','fifty','off','scheme','deal','limited','limited period'],a:'Limited period offer: up to 50% off on full home furnishing (curtains, sofa, mattress, wallpaper, blinds and more), with free home delivery. Ask us on WhatsApp for details before the offer ends.',b:[L('Ask about the offer',wa('I would like to know about the up to 50% home furnishing offer.'),1),L('Watch the offer video','/#showroom')]},
{id:'time',k:['timing','timings','time','open','close','closed','hours','kab khula','khula','kab band','kyare','khulo','sunday','ravivar','today open','holiday'],a:'',dyn:'time',b:[L('Showroom address','#addr'),L('Call us','tel:'+TEL,1)]},
{id:'tour',w:1.5,k:['showroom photo','showroom photos','showroom video','showroom videos','showroom tour','tour','inside','inside showroom','see showroom','show room photo','photos of showroom','video of showroom'],a:'Take a look inside our Vasna-Bhayli showroom: photos and short videos of our curtain fabrics, blinds, sofa fabrics, wallpaper and flooring collections.',b:[L('Showroom photos and videos','/#showroom'),L('Get directions',MAP,1),L('Book a visit on WhatsApp',wa('I would like to visit your showroom.'),1)]},
{id:'addr',k:['address','where','location','located','showroom','shop','store','kaha','kahan','kya che','kya chhe','kyan','map','directions','route','reach'],a:'Our showroom is at FF-117, K P Landmark, Vasna-Bhayli Main Road, Vadodara 391410, Gujarat.',b:[L('Open in Google Maps',MAP,1),L('Showroom timings','#time'),L('Showroom photos and videos','/#showroom'),L('Call us','tel:'+TEL,1)]},
{id:'area',k:['area','areas','serve','service area','deliver to','do you come','available in','outside vadodara','city','bharuch','anand','nadiad','halol','godhra','dahej','ankleshwar','padra','karjan','dabhoi','savli','vasad','khambhat','rajpipla','kevadia','gotri','alkapuri','akota','manjalpur','sevasi','bhayli','vasna','sama','harni','gorwa','makarpura','tandalja','atladara','karelibaug','subhanpura','fatehgunj','waghodia'],a:'We serve all of Vadodara, including Bhayli, Vasna-Bhayli, Gotri, Sevasi, Alkapuri, Akota, Manjalpur, Sama and more, plus towns within about 100 km such as Bharuch, Ankleshwar, Anand, Nadiad, Halol, Godhra, Padra and Dabhoi.',b:[L('See all areas','/areas/'),WAQ('Do you serve my area? My area is: ')]},
{id:'styles',w:1.6,k:['curtain style','curtain styles','pleat','pleats','eyelet','ripple','wave curtain','pinch pleat','box pleat','tab top','rod pocket','stitching style','silai'],a:'We stitch Arabian / 3 pleat, pinch pleat, eyelet, ripple (wave), box pleat, rod pocket, tab top and Roman curtains, plus sheer-with-main double curtains and motorized curtains. See each style with what it suits.',b:[L('Curtain styles','/services/curtain-styles'),CALC[0]]},
{id:'about',k:['about','about you','who are you','company','owner','mission','since when','history'],a:'Cube Furnishing has furnished Vadodara homes and businesses since 2008, from our showroom on Vasna-Bhayli Main Road, with 2,500+ happy customers.',b:[L('About us','/about'),L('Our services','/services/')]},
{id:'commercial',w:1.5,k:['office','hotel','hospital','cafe','restaurant','gym','school','commercial','project','bulk','corporate','clinic','showroom project','builder'],a:'Yes, we furnish offices, hotels, cafes, restaurants, gyms and hospitals too, with blinds, curtains, wallpaper and specialised flooring.',b:[L('Office furnishing','/services/office-furnishing'),L('Hotel, restaurant & café','/services/hotel-restaurant-furnishing'),L('Hospital furnishing','/services/hospital-furnishing'),L('See our work','/our-work'),L('Discuss a project on WhatsApp',wa('I have a commercial project.'),1)]},
{id:'sleepwell',k:['sleepwell','sleep well'],a:'Yes, Cube Furnishing is an authorised Sleepwell dealer in Vadodara. We also offer coir, latex, orthopedic, foam and spring mattresses.',b:[L('See mattresses','/collections/mattresses')]},
{id:'motor',k:['motor','motorized','motorised','remote','automatic','alexa','smart','app control','wifi'],a:'We fit motorized curtains and blinds with remote, mobile app, Wi-Fi and Alexa control. Motors carry a 5-year warranty and are made in India.',b:[L('Motorized curtains','/products/motorized-curtains'),L('Motorized blinds','/products/motorized-blinds')]},
{id:'outdoor',k:['outdoor','balcony','terrace','pvc','bamboo','rain','monsoon','sun shade','chik','chick','pergola','zip screen','sit out','sitout'],a:'For balconies, terraces and sit-outs we make outdoor PVC blinds, monsoon PVC blinds, zip screen blinds, pergola shades, outdoor bamboo blinds and chick (bamboo chik) blinds, to keep out sun, rain and dust.',b:[L('See outdoor blinds','/collections/outdoor-blinds'),L('Chick blinds','/products/chick-blinds'),L('Monsoon PVC blinds','/products/monsoon-pvc-blinds'),L('Zip screen blinds','/products/zip-screen-blinds')]},
{id:'curtain',k:['curtain','curtains','parda','pardaa','parde','pardo','drape','drapes','sheer','blackout','eyelet','pleat','arabian','astar','lining'],a:'We make curtains to measure: Arabian / 3 pleat, eyelet, Roman and sheer styles, in blackout, linen, cotton, silk, velvet, embroidery and printed fabrics, with lining (astar) and motorized options. We also print curtains with your own photo or design.',b:[L('See curtains','/collections/curtains-drapes'),L('Customized printed curtains','/products/customized-printed-curtains'),CALC[0]]},
{id:'blind',k:['blind','blinds','zebra','roller','venetian','wooden blind','honeycomb','vertical','vertiduo','triple shade','shangri la','shangrila','skylight','roman blind','shade','shades'],a:'We make roller (blackout, translucent and sunscreen), zebra, Roman, wooden, Venetian, vertical, Vertiduo, honeycomb, triple shade, skylight and sheer shades, plus printed blinds with any design: Ganesh, Pichwai, kids, scenic and more. Most can be motorized.',b:[L('See all blinds','/collections/blinds-shades'),L('Printed roller blinds','/products/printed-roller-blinds'),L('Printed zebra blinds','/products/printed-zebra-blinds'),CALC[1]]},
{id:'wall',k:['wallpaper','wall paper','wall','3d wall','mural','panel'],a:'We supply and fit wallpaper for homes, offices, cafes and hotels: textured, floral, 3D, peel and stick, and customized wallpaper printed to your wall size, including mandir (Om, Pichwai), kids, cafe, restaurant, vintage and office designs.',b:[L('See wallpaper','/collections/wallpaper'),L('Customized wallpaper','/products/customized-wallpaper'),L('Mandir wallpaper','/products/mandir-wallpaper'),L('Kids room wallpaper','/products/kids-room-wallpaper')]},
{id:'floor',k:['floor','flooring','carpet','carpets','vinyl','laminate','wooden floor','tile','rug','wonderfloor','armstrong','polyflor','mat'],a:'We supply and install flooring and carpets: vinyl, wood-look planks, carpet tiles and specialised hospital flooring, including Wonderfloor, Armstrong and Polyflor ranges.',b:[L('See flooring','/collections/flooring-carpets')]},
{id:'mattress',k:['mattress','mattresses','gadda','gadde','gaddi','godadu','bed','pillow'],a:'We sell mattresses as an authorised Sleepwell dealer, along with coir, latex, orthopedic, foam and spring mattresses.',b:[L('See mattresses','/collections/mattresses')]},
{id:'sofa',k:['sofa','sofa fabric','upholstery','fabric','cushion','chair','recliner','sofa repair','sofa cover'],a:'We offer sofa fabrics and upholstery, including making and re-covering sofas, in a wide range of fabrics and colours.',b:[L('See sofa and upholstery','/collections/sofa-upholstery')]},
{id:'net',k:['mosquito','net','jali','jaali','partition','pleated net'],a:'We make mosquito nets for windows and doors, including pleated nets, and partitions.',b:[L('See mosquito nets','/collections/mosquito-nets-partitions')]},
{id:'design',w:1.5,k:['design number','design no','design code','catalogue design','printed design','custom design','customized','customised','custom print','own photo','my photo','photo print','ganesh','ganesha','ganpati','krishna','radha','shiv','shiva','om','pichwai','cow','kamdhenu','mandala','buddha','god','bhagwan','bhagvan','bhagwan photo','mandir','pooja','puja','temple','spiritual','divine','scenic','nature','mountain','tropical','world map'],a:'We have thousands of ready printed designs (gods and Pichwai, Om and mantra, kids, scenic, tropical, cafe, maps and more), and we can also print your own photo. Open a product, pick a design group, and tap any design to see it large and send its number on WhatsApp. If you have a design number, type it here and I will find it.',b:[L('Customized wallpaper','/products/customized-wallpaper'),L('Mandir wallpaper','/products/mandir-wallpaper'),L('Printed roller blinds','/products/printed-roller-blinds'),L('Printed zebra blinds','/products/printed-zebra-blinds'),L('Divine design blinds','/products/divine-design-blinds'),L('Printed curtains','/products/customized-printed-curtains')]},
{id:'film',w:1.5,k:['glass film','window film','frosted','one way','one way vision','glass sticker','kach','kaach','sun control film','privacy film','glass door'],a:'We fit glass and window films: frosted privacy film, one way vision film, sun control film and printed glass film for homes, offices and shops.',b:[L('Glass film / window film','/products/glass-film-window-film')]},
{id:'order',w:1.5,k:['order','order online','buy','purchase','book order','place order','online','kharidi','kharidvu','khareedna','lena hai','joie che','joiye','chahiye'],a:'You can place your order online: choose the products, add your window sizes, and send it to us on WhatsApp in one go. We confirm the final price and fitting date with you before any payment.',b:[L('Order online','/order'),L('Book a measurement visit','/book-measurement-visit'),CALC[0],CALC[1]]},
{id:'products',k:['product','products','what do you sell','items','range','collection','catalogue','catalog','samples','sample','designs'],a:'We supply and install curtains, blinds, outdoor blinds, wallpaper, glass film, sofa fabrics and upholstery, mattresses (authorised Sleepwell dealer), flooring and carpets, and mosquito nets and partitions. Type any product name, or a design number, and I will open it for you.',b:[L('All products','/#products'),L('Curtains','/collections/curtains-drapes'),L('Blinds','/collections/blinds-shades'),L('Wallpaper','/collections/wallpaper'),L('Sofa and upholstery','/collections/sofa-upholstery'),L('Mattresses','/collections/mattresses'),L('Flooring','/collections/flooring-carpets'),L('Outdoor blinds','/collections/outdoor-blinds'),L('Mosquito nets','/collections/mosquito-nets-partitions')]},
{id:'work',k:['work','photos','photo','pictures','gallery','video','videos','installed','projects done','portfolio','review','reviews'],a:'See photos and videos of curtains and blinds our team has installed in Vadodara, and watch the story of how Cube Furnishing started.',b:[L('Our work','/our-work'),L('Showroom tour','/#showroom'),L('Our story video','/#story'),L('Customer reviews','/#review')]},
{id:'story',k:['about','story','since','history','established','started','owner','who are you','company','experience','years'],a:'Cube Furnishing started in Vadodara in 2008 and grew into a full home furnishing showroom on Vasna-Bhayli Main Road, with 2,500+ happy customers.',b:[L('Watch our story','/#story')]},
{id:'contact',k:['contact','call','phone','number','mobile','whatsapp','talk','speak','human','person','agent','executive','callback','call back','email'],a:'You can reach us on WhatsApp or call +91 97275 96969. Email: info@cubefurnishing.com.',b:[L('Chat on WhatsApp',wa('I have a question.'),1),L('Call us','tel:'+TEL,1)]}
];
const BY=Object.fromEntries(T.map(x=>[x.id,x]));
const MENU=[['Products','products'],['Designs','design'],['Price','price'],['Order online','order'],['Home visit','measure'],['Showroom & timings','addr'],['Areas','area'],['Offer','offer'],['Talk to us','contact']];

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


/* ---------- product and design-number search (index loaded on first use) ---------- */
let IDX=null,IDXP=null,DF={};
const SYN={skirting:'accessories',coving:'accessories',nosing:'accessories',capping:'accessories',welding:'accessories',parda:'curtains',pardaa:'curtains',parde:'curtains',pardo:'curtains',pardas:'curtains',jali:'net',jaali:'net',gadda:'mattress',gadde:'mattress',godadu:'mattress',chik:'chick',chiks:'chick',ganpati:'ganesh',ganesha:'ganesh',bhagwan:'god',bhagvan:'god',puja:'pooja',temple:'mandir',kids:'kids',children:'kids',child:'kids',baby:'kids',bachcha:'kids',window:'window',shangrila:'triple',shangri:'triple',motorised:'motorized',automatic:'motorized',remote:'motorized',wall:'wallpaper',frosted:'film',sticker:'film'};
const SKIP=new Set('the and for you your have want need with show see what which price rate cost kitna kitne ketla how much near shop best good some any please plz pls need chahiye joie joiye hai che chhe mujhe mane for give send tell about can are this that there here from vadodara baroda offer discount sale visit home time days day install installation fitting order online payment showroom address location contact call number warranty guarantee much rate rates cost charges quote estimate do have'.split(' '));
function loadIdx(){if(!IDXP)IDXP=fetch('/chat-index.json').then(r=>r.json()).then(j=>{IDX=j;for(const p of j.p){p.w=new Set(p[3].split(' ').map(stem));for(const w of p.w)DF[w]=(DF[w]||0)+1}}).catch(()=>{IDXP=null});return IDXP||Promise.resolve()}
const stem=w=>w.length>4&&w.endsWith('s')&&!w.endsWith('ss')?w.slice(0,-1):w;
function qwords(q){return norm(q).trim().split(' ').map(w=>SYN[w]||w).filter(w=>w&&w.length>1&&!SKIP.has(w)).map(stem)}
function findProducts(q,maxdf=12){
  if(!IDX)return[];const ws=[...new Set(qwords(q))];if(!ws.length)return[];const n=IDX.p.length,out=[];
  for(const p of IDX.p){let sc=0,strong=0;for(const w of ws){if(!p.w.has(w))continue;const df=DF[w]||n;sc+=Math.log(1+n/df);if(df<=maxdf)strong++}
    const nm=' '+norm(p[1]).trim()+' ';if(nm.length>4&&norm(q).includes(nm))sc+=4,strong++;
    if(strong)out.push([sc,p])}
  out.sort((a,b)=>b[0]-a[0]);if(!out.length)return[];const top=out[0][0];
  return out.filter(x=>x[0]>=top*0.6).slice(0,5).map(x=>x[1]);
}
function findCode(q){
  if(!IDX)return null;const toks=q.toUpperCase().replace(/[^A-Z0-9 ]+/g,' ').trim().split(/\s+/);
  for(let i=0;i<toks.length;i++){for(const c of [toks[i]+(toks[i+1]||'')+(toks[i+2]||''),toks[i]+(toks[i+1]||''),toks[i]]){if(c.length>=2&&/\d/.test(c)&&IDX.d[c])return{code:c,list:IDX.d[c].map(i=>IDX.p[i])}}}
  return null;
}
function loadRates(){return window.CUBE?Promise.resolve():new Promise(r=>{const sc=document.createElement('script');sc.src='/cube-rates.js';sc.onload=sc.onerror=()=>r();document.head.appendChild(sc)})}
const RK={roller:'roller',blackout:'roller',translucent:'roller',sunscreen:'roller',printed:'printed',zebra:'zebra',wooden:'wooden',wood:'wooden',honeycomb:'honey',cellular:'honey',venetian:'venetian',aluminium:'venetian',roman:'roman',triple:'triple',shangri:'triple',shangrila:'triple',vertiduo:'vertiduo',chick:'chick',chik:'chick'};
function priceText(q){
  const base='Prices depend on your window size and the fabric or material you choose.';
  if(!window.CUBE)return base+' Check an estimate in seconds with our price calculators, or send your measurements on WhatsApp for an exact quote.';
  const B=window.CUBE.BLIND_TYPES,ws=qwords(q||'');let k=null;for(const w of ws)if(RK[w]){k=RK[w];if(k==='roller'&&ws.includes('printed'))k='printed';break}
  if(k){const t=B.find(x=>x[0]===k);if(t)return t[1]+' start from ₹'+t[2]+' per sq ft (fitting extra, GST 18% extra). The final price depends on the exact size and range you choose. Use the calculator for a full estimate, or send your sizes on WhatsApp.'}
  return base+' Blinds start from (per sq ft): '+B.map(t=>(t[1].startsWith('Roller blinds –')?'Printed roller':t[1].replace(/ blinds.*$/i,''))+' ₹'+t[2]).join(', ')+'. Fitting and GST are extra. For curtains, the price depends on the fabric; the curtain calculator works it out from your window size.';
}
const CAT=new Set(['curtain','blind','wall','floor','mattress','sofa','net','outdoor','motor','sleepwell','design','film']);
const ev=(n,p)=>{try{window.gtag&&gtag('event',n,p)}catch(e){}};
const prodChips=ps=>ps.map(p=>L(p[1],'/products/'+p[0]));
/* ---------- precise answers: product facts, FAQs from every page, follow-up questions ---------- */
const SLUGRATE={'roller-blinds':'roller','blackout-roller-blinds':'roller','translucent-roller-blinds':'roller','sunscreen-roller-blinds':'roller','printed-roller-blinds':'printed','zebra-blinds':'zebra','wooden-blinds':'wooden','honeycomb-blinds':'honey','venetian-blinds':'venetian','aluminium-venetian-blinds':'venetian','roman-blinds':'roman','triple-shade-blinds':'triple','vertiduo-blinds':'vertiduo','chick-blinds':'chick'};
const QSYN={cost:'price',rate:'price',rates:'price',kitna:'price',kitne:'price',kitni:'price',ketla:'price',ketlu:'price',kimat:'price',keemat:'price',bhav:'price',charges:'price',charge:'price',quote:'price',budget:'price',remote:'motorized',automatic:'motorized',alexa:'motorized',motor:'motorized',motorised:'motorized',app:'motorized',naap:'measure',measurement:'measure',visit:'measure',wash:'clean',washable:'clean',cleaning:'clean',sample:'samples',swatch:'samples',colour:'colours',color:'colours',colors:'colours',designs:'design',waterproof:'water',fit:'install',fitting:'install',lagana:'install'};
const QSTOP=new Set('is are do does did can could will would you your we our i me my a an the of for to in on at by and or it its be have has what which how who when where why this that with from about any much many there please plz pls hai che kya ka ki ke ko se mein me vadodara baroda'.split(' '));
const stem2=w=>{w=stem(w);return w.length>6?w.replace(/(able|ible|ing|ed|es)$/,''):w};
const qw=q=>norm(q).trim().split(' ').map(w=>SYN[w]||w).map(w=>QSYN[w]||w).filter(w=>w&&!QSTOP.has(w)).map(stem2);
let LASTP=null;const PAGEP=(location.pathname.match(/^\/products\/([a-z0-9-]+)/)||[])[1];
const bySlug=s=>IDX&&IDX.p.find(p=>p[0]===s);
function faqBest(list,words,skip){ /* list of [q,a,...]; words = question words without the product name */
  let best=null,bs=0;for(const f of list){const fw=new Set(qw(f[0]).filter(w=>!skip.has(w)));let sc=0;for(const w of words)if(fw.has(w))sc+=w.length>3?1.2:0.8;
    if(sc&&fw.size)sc=sc/Math.sqrt(fw.size);if(sc>bs){bs=sc;best=f}}
  return bs>=0.55?best:null;
}
function rateOf(p){const k=SLUGRATE[p[0]];if(!k||!window.CUBE)return'';const t=window.CUBE.BLIND_TYPES.find(x=>x[0]===k);return t?t[1].replace('Roller blinds – customized printed','Printed roller blinds')+' start from ₹'+t[2]+' per sq ft (fitting extra, GST 18% extra).':''}
function designText(p){if(!p[7])return'';let t=p[1]+' has '+p[7].toLocaleString('en-IN')+' designs on our website';if(p[8]&&p[8].length>1)t+=', in '+p[8].length+' groups: '+p[8].slice(0,8).map(g=>g[0]+' ('+g[1]+')').join(', ')+(p[8].length>8?' and more':'');return t+'. Tap any design to see it large and send its number on WhatsApp.'}
function productCard(p){const parts=[p[4]];if(p[5]&&p[5].length)parts.push('• '+p[5].slice(0,5).join('\n• '));const r=rateOf(p);if(r)parts.push(r);if(p[7])parts.push(p[7].toLocaleString('en-IN')+' designs to choose from.');return parts.join('\n\n')}
function pchips(p,q,extra){return[L('Open '+p[1],'/products/'+p[0]),...(extra||[]),L('Ask on WhatsApp',wa('I have a question about '+p[1]+(q?': '+q:'.')),1)]}
const CATW={curtain:'curtains-drapes',parda:'curtains-drapes',blind:'blinds-shades',wallpaper:'wallpaper',mattress:'mattresses',sofa:'sofa-upholstery',floor:'flooring-carpets',flooring:'flooring-carpets',carpet:'flooring-carpets',net:'mosquito-nets-partitions',mosquito:'mosquito-nets-partitions',film:'glass-film'};
let NDF=null;
function nameProduct(q){
  if(!IDX)return null;if(!NDF){NDF={};for(const p of IDX.p){p.nw=new Set(qwords(p[1]));for(const w of p.nw)NDF[w]=(NDF[w]||0)+1}}
  const arr=qwords(q).map(w=>QSYN[w]||w),ws=new Set(arr),feat=new Set(['motorized','printed','design','kids','price']);let best=null,bs=0;
  const cats=arr.filter(w=>['curtain','blind','wallpaper','mattress','sofa','flooring','carpet','net','film','shade'].includes(w));
  for(const p of IDX.p){if(cats.length&&!cats.some(c=>p.nw.has(c)))continue;let m=0,rare=0,pos=99;for(const w of p.nw)if(ws.has(w)){m++;if(NDF[w]<=6&&!(feat.has(w)&&!cats.length))rare+=NDF[w]==1?1.2:1;pos=Math.min(pos,arr.indexOf(w))}if(!rare)continue;const sc=m+rare*0.5-p.nw.size*0.05-pos*0.02;if(sc>bs){bs=sc;best=p}}
  return best;
}
function faqScore(list,words,skip,qi){ /* list items: question at index qi */
  let best=null,bs=0;for(const f of list){const fw=new Set(qw(f[qi]).filter(w=>!skip.has(w)));if(!fw.size)continue;let sc=0,m=0;for(const w of words)if(fw.has(w)){sc+=w.length>3?1.2:0.8;m++}
    if(!m)continue;sc=sc/Math.sqrt(fw.size)*(m/Math.max(words.length,1)>=0.5?1:0.7);if(sc>bs){bs=sc;best=f}}
  return best?{f:best,s:bs}:null;
}
const done=()=>{chips([{t:'More topics',topic:'hi'}]);end()};
async function answer(q){
  await loadIdx();const c=findCode(q);
  if(c){const p=c.list[0];c.code=/^FL[A-Z]{2}\d/.test(c.code)?c.code.replace(/^FL([A-Z]{2})(\d+)$/,'FL-$1-$2'):c.code.replace(/^([A-Z]+)(\d)/,'$1-$2');LASTP=p;add('cfc-b','Design '+c.code+' is in our '+c.list.map(x=>x[1]).join(' and ')+' range. Tap below to see it large, or ask for a quote on WhatsApp.');
    chips([...c.list.map(x=>L('See design in '+x[1],'/products/'+x[0]+'?design='+encodeURIComponent(c.code))),L('Quote for design '+c.code,wa('I would like a quote for '+p[1]+', design '+c.code+'.'),1)]);
    ev('chat_search',{chat_topic:'design_number',chat_product:p[1]});return done()}
  const sw=norm(q),words=qw(q),qs=qwords(q);
  let x=match(q);
  const intent=['price','days','install','warranty','pay','measure','order','offer','time'].map(id=>BY[id]).find(t=>t.k.some(k=>sw.includes(' '+k+' ')));
  if(intent&&(!x||CAT.has(x.id)))x=intent;
  const generic=['blinds','blind','curtains','curtain','wallpaper','mattress','mattresses','sofa','flooring','carpet','shades','parda'].includes(sw.trim());
  const named=generic?null:nameProduct(q);
  let ctx=named||LASTP||bySlug(PAGEP)||null;
  /* drop the earlier product if the customer now talks about another kind of product */
  if(ctx&&!named){for(const w of qs){const cw=CATW[w];if(cw&&cw!==ctx[2]&&!(cw==='glass-film'&&ctx[0].startsWith('glass')))ctx=null;if(!ctx)break}}
  if(ctx&&!named&&x&&['time','addr','area','offer','contact','pay','hi','thanks','story','tour','commercial','order'].includes(x.id))ctx=null;
  const own=ctx?new Set(qw(ctx[1])):new Set(),rest=words.filter(w=>!own.has(w));
  if(ctx)LASTP=ctx;
  const say=(t,ch,topic)=>{add('cfc-b',t);chips(ch);ev('chat_search',{chat_topic:topic,chat_product:ctx?ctx[1]:''});done()};
  if(ctx){
    if(named&&!rest.length){await loadRates();return say(productCard(ctx),pchips(ctx,''),'product')}
    const fill=new Set(['price','blind','curtain','shade','total','approx','approximate','starting','start','minimum','sq','ft','feet','per','square','window','size','give','tell','know','want']);
    if((rest.includes('price')||(x&&x.id==='price'))&&rest.every(w=>fill.has(w)||ctx.w.has(w))){await loadRates();const gm=ctx[0]==='motorized-blinds'&&IDX.g.find(g=>/motorized blinds cost/i.test(g[2]));const f=gm?[gm[2],gm[3]]:ctx[6].find(f=>/price/i.test(f[0]));const r=rateOf(ctx);
      return say((r?r+' ':'')+(f?f[1]:'Send your sizes on WhatsApp for a quote.'),pchips(ctx,'',SLUGRATE[ctx[0]]?[CALC[1]]:ctx[2]==='curtains-drapes'?[CALC[0]]:[]),'product_price')}
    if(ctx[7]&&rest.some(w=>['design','colours','option','pattern','choice','variety','collection'].includes(w)))return say(designText(ctx),pchips(ctx,'',[L('See the designs','/products/'+ctx[0]+'#designs')]),'product_designs');
  }
  const cf=ctx&&rest.length?faqScore([...ctx[6],...(ctx[0]==='glass-film-window-film'?[]:(IDX.c&&IDX.c[ctx[2]])||[]),...(ctx[5]||[]).map(t=>[t,t])],rest,own,0):null;
  const CN={'curtains-drapes':'Curtains & Drapes','blinds-shades':'Blinds & Shades','wallpaper':'Wallpaper','flooring-carpets':'Flooring & Carpets','mattresses':'Mattresses','sofa-upholstery':'Sofa & Upholstery','mosquito-nets-partitions':'Mosquito nets','outdoor-blinds':'Outdoor blinds'};
  const GC=IDX&&IDX.c?Object.entries(IDX.c).flatMap(([k,v])=>v.map(f=>['/collections/'+k,CN[k]||k,f[0],f[1]])):[];
  const gf=faqScore(IDX?[...IDX.g,...GC]:[],words,new Set(),2);
  const cs=cf?cf.s+(named?0.4:0.2):0,gs=gf?gf.s:0;
  const keepTopic=x&&['time','addr','offer','contact','pay','hi','thanks','area','warranty'].includes(x.id);
  if(!keepTopic&&cs>=0.75&&cs>=gs)return say(cf.f[1],pchips(ctx,q),'product_faq');
  if(!keepTopic&&gs>=0.9){const g=gf.f;return say(g[3],[...(g[0]!=='/'?[L(g[1],g[0])]:[]),L('Ask on WhatsApp',wa(q),1)],'site_faq')}
  if(named&&!keepTopic){await loadRates();const unknown=rest.filter(w=>!ctx.w.has(w)&&w.length>2);
    return say((unknown.length?'I don\'t have a written answer to that for '+ctx[1]+', so please ask our team on WhatsApp. Here is what we have:\n\n':'')+productCard(ctx),pchips(ctx,q),'product')}
  if(x&&x.dyn==='price')await loadRates();
  const ps=findProducts(q,x&&!CAT.has(x.id)?4:12);
  ev('chat_search',{chat_topic:x?x.id:(ps.length?'product':'no_answer'),chat_product:ps[0]?ps[0][1]:''});
  if(!x&&ps.length){add('cfc-b',ps.length>1?'Here are the products that match. Tap one to see photos, designs and prices.':'Here is the matching product. Tap to see photos, designs and prices.');chips([...prodChips(ps),L('Ask on WhatsApp',wa(q),1)]);return done()}
  reply(x,q,generic?[]:ps);
}
/* ---------- interface ---------- */
const css=`.cfab{display:none!important}
.cfc-btn .cfx-i2{display:none}.cfc-btn.on .cfx-i1{display:none}.cfc-btn.on .cfx-i2{display:block}.cfc-btn.on{background:#4a1c56}.cfc-btn:hover{filter:brightness(.95)}
.cfx-m{position:fixed;right:calc(18px + env(safe-area-inset-right,0px));bottom:calc(92px + env(safe-area-inset-bottom,0px));z-index:31;width:min(300px,calc(100vw - 32px));max-height:calc(100vh - 170px);overflow:auto;background:#fff;border-radius:14px;box-shadow:0 14px 40px rgba(36,19,41,.3),0 0 0 1px rgba(36,19,41,.08);padding:8px;font:500 1rem/1.2 "Figtree","Segoe UI",system-ui,sans-serif;animation:cfxin .16s ease-out}
@keyframes cfxin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.cfx-m[hidden]{display:none}
.cfx-t{margin:6px 10px 6px;font-weight:700;color:#4a1c56;font-size:.95rem}
.cfx-m a{display:flex;align-items:center;gap:14px;padding:11px 10px;border-radius:8px;color:#2b1a33;text-decoration:none;min-height:44px}
.cfx-m a:hover,.cfx-m a:focus-visible{background:#f6efe6;outline:none}
.cfx-m svg{width:26px;height:26px;flex:none;color:#4a1c56}
.cfc-btn{position:fixed;right:calc(18px + env(safe-area-inset-right,0px));bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:30;display:flex;align-items:center;gap:8px;min-height:52px;padding:0 20px 0 14px;border-radius:999px;border:2px solid #fff;background:#e2531f;color:#fff;font:700 1rem/1.1 "Figtree","Segoe UI",system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(36,19,41,.38)}
.cfc-btn:hover{background:#c9461a}.cfc-btn:focus-visible,.cfc-p button:focus-visible,.cfc-p a:focus-visible,.cfc-p input:focus-visible{outline:3px solid #f0a35e;outline-offset:2px}
.cfc-btn svg{width:24px;height:24px;flex:none}
.cfc-p{position:fixed;right:calc(18px + env(safe-area-inset-right,0px));bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:31;width:min(380px,calc(100vw - 36px));height:min(560px,calc(100vh - 110px));display:flex;flex-direction:column;background:#faf7f2;color:#241329;border-radius:14px;overflow:hidden;box-shadow:0 18px 50px rgba(36,19,41,.35),0 0 0 1px rgba(36,19,41,.08);font:15px/1.45 "Figtree","Segoe UI",system-ui,sans-serif}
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
@media(max-width:720px){.cfc-btn{min-height:0;width:60px;height:60px;padding:0;justify-content:center;right:calc(14px + env(safe-area-inset-right,0px))}.cfc-btn span{display:none}.cfx-m{right:calc(14px + env(safe-area-inset-right,0px))}.cfc-btn span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.cfc-p{left:0;right:0;bottom:0;width:100%;height:min(88vh,640px);border-radius:16px 16px 0 0;padding-bottom:env(safe-area-inset-bottom,0px)}}
@media(prefers-reduced-motion:no-preference){.cfc-p:not([hidden]){animation:cfcin .18s ease-out}@keyframes cfcin{from{opacity:0;transform:translateY(12px)}}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>';
const btn=document.createElement('button');btn.type='button';btn.className='cfc-btn';btn.setAttribute('aria-haspopup','dialog');btn.setAttribute('aria-expanded','false');btn.innerHTML='<svg class="cfx-i1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg><svg class="cfx-i2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span>Contact us</span>';btn.setAttribute('aria-label','Contact us');btn.setAttribute('aria-haspopup','menu');
const p=document.createElement('div');p.className='cfc-p';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Chat with Cube Furnishing');
p.innerHTML='<div class="cfc-h"><div><b>Cube Furnishing</b><small>Quick answers · team on WhatsApp</small></div><button type="button" class="cfc-x" aria-label="Close chat">×</button></div><div class="cfc-log" role="log" aria-live="polite"></div><form class="cfc-f"><input type="text" aria-label="Type your question" placeholder="Type your question…" autocomplete="off" maxlength="300"><button type="submit">Send</button></form><div class="cfc-note">Automatic answers. For an exact quote, message us on WhatsApp.</div>';
const WAN='919727596969',wq=t=>'https://wa.me/'+WAN+'?text='+encodeURIComponent(t);
const MI=[['WhatsApp',wq('Hello Cube Furnishing, I would like to know more.'),'M3 21l1.7-5A8.5 8.5 0 1 1 12 20.5a8.4 8.4 0 0 1-4-1z|M9 8.5c0 3 2.5 6 6 6.5l1-1.6-2-1-1 .8a5 5 0 0 1-2.5-2.6l.8-1-1-2z','whatsapp_click','#128c4a'],
['Call now','tel:+919727596969','M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2','call_click'],
['Request a callback',wq('Hello Cube Furnishing, please call me back. My name is '),'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2|M15 3h6v6|M21 3l-6 6','callback_click'],
['Chat with us','#chat','M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z|M8.5 11h.01M12 11h.01M15.5 11h.01','chat_open'],
['Email us','mailto:info@cubefurnishing.com','M3 5h18v14H3z|M3 6l9 7 9-7','email_click'],
['Curtain price calculator','/curtain-price-calculator','M4 3h16v18H4z|M8 7h8|M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01','calc_click'],
['Blinds price calculator','/blinds-price-calculator','M3 3.5h18|M5 3.5v13h14v-13|M5 7.5h14M5 11.5h14|M12 16.5v4','calc_click'],
['Book a home visit','/book-measurement-visit','M4 5h16v15H4z|M4 9h16|M8 3v4M16 3v4','book_visit_click'],
['Directions to showroom','https://maps.google.com/?cid=15455004881773516316','M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z|M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5','directions_click']];
const mn=document.createElement('div');mn.className='cfx-m';mn.hidden=true;mn.setAttribute('role','menu');mn.setAttribute('aria-label','How would you like to reach us?');
mn.innerHTML='<p class="cfx-t">How can we help?</p>'+MI.map(m=>'<a role="menuitem" href="'+m[1]+'" data-ev="'+m[3]+'"'+(m[1].startsWith('http')?' target="_blank" rel="noopener"':'')+'><svg viewBox="0 0 24 24" fill="none" stroke="'+(m[4]||'currentColor')+'" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+m[2].split('|').map(d=>'<path d="'+d+'"/>').join('')+'</svg><span>'+m[0]+'</span></a>').join('');
document.body.append(btn,mn,p);
const menuOpen=v=>{mn.hidden=!v;btn.classList.toggle('on',v);btn.setAttribute('aria-expanded',String(v));if(v){p.hidden=true;mn.querySelector('a').focus({preventScroll:true})}};
mn.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;ev('contact_menu',{option:a.textContent});if(a.getAttribute('href')==='#chat'){e.preventDefault();menuOpen(false);open()}else menuOpen(false)});
document.addEventListener('click',e=>{if(!mn.hidden&&!mn.contains(e.target)&&!btn.contains(e.target))menuOpen(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mn.hidden){menuOpen(false);btn.focus()}});
const log=p.querySelector('.cfc-log'),inp=p.querySelector('input');

function lift(){ /* keep the button above bottom bars (phone quick-action bars) */
  let off=0;for(const el of document.querySelectorAll('.abar,.bnav,.mbar')){const cs=getComputedStyle(el);if(cs.display!=='none'&&cs.visibility!=='hidden'&&cs.position==='fixed'&&!el.hidden){off=Math.max(off,el.getBoundingClientRect().height)}}
  btn.style.bottom=off?`calc(${Math.round(off)+14}px)`:'';btn.style.left='';btn.style.right='';
  mn.style.bottom=off?`calc(${Math.round(off)+84}px)`:'';
}
lift();addEventListener('resize',lift);let lq=0;addEventListener('scroll',()=>{if(!lq){lq=1;requestAnimationFrame(()=>{lq=0;lift()})}},{passive:true});addEventListener('load',lift);

function add(cls,text){const d=document.createElement('div');d.className='cfc-m '+cls;d.textContent=text;log.appendChild(d);return d}
function chips(list){
  if(!list||!list.length)return;const w=document.createElement('div');w.className='cfc-ch';
  for(const x of list){
    if(x.topic){const b=document.createElement('button');b.type='button';b.textContent=x.t;b.onclick=()=>{add('cfc-u',x.t);const y=BY[x.topic];if(y.dyn==='price')loadRates().then(()=>reply(y));else reply(y);ev('chat_search',{chat_topic:x.topic,chat_product:''})};w.appendChild(b);continue}
    if(x.h==='#addr'||x.h==='#time'){const b=document.createElement('button');b.type='button';b.textContent=x.t;b.onclick=()=>{add('cfc-u',x.t);reply(BY[x.h.slice(1)])};w.appendChild(b);continue}
    const a=document.createElement('a');a.href=x.h;a.textContent=x.t;
    if(x.h.startsWith('https://wa.me')){a.className='cfc-wa';a.target='_blank';a.rel='noopener'}else if(x.ext&&x.h.startsWith('http')){a.target='_blank';a.rel='noopener'}
    w.appendChild(a)}
  log.appendChild(w);
}
const menu=()=>MENU.map(([t,topic])=>({t,topic}));
function reply(x,q,ps){
  if(!x){add('cfc-b','Sorry, I don\'t have an answer for that here. Our team can help you directly on WhatsApp.');chips([L('Send this question on WhatsApp',wa(q||'I have a question.'),1),{t:'Show topics',topic:'hi'}]);return end()}
  add('cfc-b',x.dyn==='time'?timeText():x.dyn==='price'?priceText(q):x.a);
  chips(x.menu?menu():x.b);
  if(ps&&ps.length&&!x.menu){add('cfc-b','Matching products:');chips(prodChips(ps))}
  if(!x.menu)chips([{t:'More topics',topic:'hi'}]);
  end();
}
function end(){requestAnimationFrame(()=>{log.scrollTop=log.scrollHeight})}
let started=false;
function open(){loadIdx();p.hidden=false;btn.hidden=true;btn.setAttribute('aria-expanded','true');
  if(!started){started=true;add('cfc-b','Hello! Welcome to Cube Furnishing, Vadodara. How can we help you today? Tap a topic below or type your question.');chips(menu());}
  setTimeout(()=>{if(matchMedia('(min-width:721px)').matches)inp.focus()},50)}
function close(){p.hidden=true;btn.hidden=false;btn.setAttribute('aria-expanded','false');btn.focus()}
btn.onclick=()=>menuOpen(mn.hidden);p.querySelector('.cfc-x').onclick=close;
p.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
p.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const q=inp.value.trim();if(!q)return;inp.value='';add('cfc-u',q);setTimeout(()=>answer(q),150)});
})();
/* product pages: "Add to enquiry list" (the list is sent from the home page enquiry form) */
(()=>{const m=location.pathname.match(/^\/products\/([a-z0-9-]+?)(?:\.html)?$/),row=document.querySelector('.info .row');if(!m||!row||!document.querySelector('.info h1'))return;const slug=m[1];
const get=()=>{try{return JSON.parse(localStorage.getItem('cube-list')||'[]')}catch(e){return[]}},put=l=>{try{localStorage.setItem('cube-list',JSON.stringify(l))}catch(e){}};
const b=document.createElement('button');b.type='button';b.className='btn ghost';const v=document.createElement('a');v.href='/#visit';v.className='btn ghost';
const draw=()=>{const l=get(),on=l.includes(slug);b.textContent=on?'On your enquiry list ✓':'Add to enquiry list';b.setAttribute('aria-pressed',String(on));v.textContent='Send my list ('+l.length+')';v.hidden=!l.length};
b.onclick=()=>{let l=get();l=l.includes(slug)?l.filter(s=>s!==slug):[...l,slug];put(l);draw();try{window.gtag&&gtag('event','add_to_list',{product:document.querySelector('.info h1').textContent})}catch(e){}};
row.children[0].after(b,v);draw()})();
