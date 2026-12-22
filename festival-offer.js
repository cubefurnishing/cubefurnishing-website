/* Festival label, picture and banners for the 2/3/4 BHK packages. Switches by date (India time).
   Add a row: [from, to, folder, label, picture description]. Outside these dates it says "Festive offer". */
(function(){
  var S=[
    ['2026-12-01','2026-12-25','christmas','Christmas','Santa with a gift'],
    ['2026-12-26','2027-01-05','new-year','New Year','Fireworks and gifts'],
    ['2027-01-06','2027-01-15','uttarayan','Uttarayan','Kites and firki'],
    ['2027-01-16','2027-01-26','republic-day','Republic Day','Saffron, white and green balloons'],
    ['2027-03-08','2027-03-22','holi','Holi','Holi colours'],
    ['2027-08-05','2027-08-15','independence-day','Independence Day','Saffron, white and green balloons'],
    ['2027-09-20','2027-10-09','navratri','Navratri','Garba pot and dandiya'],
    ['2027-10-10','2027-11-05','diwali','Diwali','Diwali diyas'],
    ['2027-12-15','2027-12-25','christmas','Christmas','Santa with a gift'],
    ['2027-12-26','2028-01-05','new-year','New Year','Fireworks and gifts']
  ];
  var q=(location.search.match(/[?&]festdate=(\d{4}-\d\d-\d\d)/)||[])[1];
  var d=q||new Date(Date.now()+19800000).toISOString().slice(0,10),f=null;
  S.forEach(function(r){if(d>=r[0]&&d<=r[1])f=r;});
  if(!f)return;
  function all(s,fn){[].forEach.call(document.querySelectorAll(s),fn);}
  all('[data-fest=label]',function(e){e.textContent=f[3]+' offer';});
  all('[data-fest=bar]',function(e){e.textContent=f[3]+' home packages';});
  all('[data-fest=art]',function(e){e.src='/images/offers/art/'+f[2]+'.svg';e.alt=f[4]+', Cube Furnishing '+f[3]+' offer';});
  all('a[data-festwa]',function(e){e.href=e.href.replace('festive%20offer',encodeURIComponent(f[3]+' offer'));});
  all('[data-fest=banner]',function(a){var n=a.getAttribute('data-bhk'),i=a.querySelector('img');
    a.href='/images/offers/'+f[2]+'/'+n+'-bhk-home-furnishing-package-vadodara.jpg';i.src='/images/offers/'+f[2]+'/'+n+'-bhk-package.webp';});
})();
