// Data. null = not confirmed.
const L = [
  {id:'legion', name:'Legion 5 15IRX10', short:'Legion 5', c:'#ff3b30', price:173990, cpu:'Core i7-13650HX', cores:14, threads:20, maxGHz:4.9,
   gpu:'RTX 5060', cuda:3328, vram:8, tgp:115, speed:100, ram:16, ramNote:'DDR5, upgradable', storage:1024,
   screen:15.3, res:'1920×1200', px:1920*1200, hz:165, nits:300, panel:'IPS', battery:80, weight:2.0, os:'Win 11 + Office 2024', conf:{tgp:1}},
  {id:'aw5060', name:'Dell AW 16 (RTX 5060)', short:'Dell AW16 5060', c:'#5aa2ff', price:160495, cpu:'Core 7 240H', cores:10, threads:16, maxGHz:5.2,
   gpu:'RTX 5060', cuda:3328, vram:8, tgp:80, speed:88, ram:32, ramNote:'DDR5', storage:1024,
   screen:16, res:'2560×1600', px:2560*1600, hz:120, nits:300, panel:'2.5K anti-glare', battery:96, weight:2.5, os:'Win 11 + Office H&S', conf:{hz:0}},
  {id:'omen', name:'HP OMEN 16', short:'HP OMEN 16', c:'#2fd08a', price:168995, cpu:'Core Ultra 7 H', cores:16, threads:16, maxGHz:5.1,
   gpu:'RTX 5060', cuda:3328, vram:8, tgp:80, speed:88, ram:24, ramNote:'DDR5-5600, 1 stick', storage:1024,
   screen:16, res:null, px:null, hz:null, nits:null, panel:null, battery:null, weight:2.4, os:'Win 11 Home', conf:{tgp:0, weight:0, cpu:0}},
  {id:'loq', name:'Lenovo LOQ 15', short:'LOQ 15', c:'#f5b73b', price:179999, cpu:'Ryzen 7 250', cores:8, threads:16, maxGHz:5.1,
   gpu:'RTX 5060', cuda:3328, vram:8, tgp:115, speed:97, ram:16, ramNote:'DDR5', storage:512,
   screen:15.6, res:'1920×1080', px:1920*1080, hz:144, nits:300, panel:'FHD anti-glare, sRGB', battery:60, weight:2.4, os:'Win 11 + Office 2024', conf:{tgp:0}},
  {id:'aw5050', name:'Dell AW 16 (RTX 5050)', short:'Dell AW16 5050', c:'#b58cff', price:149495, cpu:'Core 7 240H', cores:10, threads:16, maxGHz:5.2,
   gpu:'RTX 5050', cuda:2560, vram:8, tgp:null, speed:70, ram:16, ramNote:'DDR5', storage:1024,
   screen:16, res:'2560×1600', px:2560*1600, hz:120, nits:300, panel:'2.5K anti-glare', battery:96, weight:2.5, os:'Win 11 + Office H&S', conf:{hz:0, tgp:0}},
  // HyperX OMEN 15: not seen in store. Price = Reliance listing for the 24 GB/1 TB model (₹1,92,490). Launch price was ₹1,49,999.
  {id:'hx15', name:'HyperX OMEN 15 (RTX 5060)', short:'HyperX OMEN 15', c:'#ff7ac6', price:192490, cpu:'Core i7-14650HX', cores:16, threads:24, maxGHz:5.2,
   gpu:'RTX 5060', cuda:3328, vram:8, tgp:115, speed:97, ram:24, ramNote:'DDR5 (24 GB listing)', storage:1024,
   screen:15.3, res:'2560×1600', px:2560*1600, hz:180, nits:500, panel:'IPS, 100% sRGB', battery:null, weight:2.4, os:'Windows 11', conf:{tgp:0, ram:0, storage:0, cores:0, threads:0, maxGHz:0, speed:0}},
  // Acer Predator Helios Neo 16S AI (PHN16S-71), RTX 5060. Not seen in store. Price = 2025 launch price on Amazon; now conflicting.
  {id:'phn', name:'Acer Predator Helios Neo 16S AI', short:'Predator 16S AI', c:'#38d6e8', price:174999, cpu:'Core Ultra 7 255HX', cores:20, threads:20, maxGHz:5.2,
   gpu:'RTX 5060', cuda:3328, vram:8, tgp:115, speed:97, ram:16, ramNote:'DDR5', storage:1024,
   screen:16, res:'2560×1600', px:2560*1600, hz:165, nits:null, panel:'OLED (165–240 Hz by version)', battery:null, weight:2.3, os:'Windows 11 Home', conf:{tgp:0, cores:0, threads:0, maxGHz:0, hz:0, weight:0, price:0}}
];
// "conf: {key:0}" = unconfirmed value

// Photos, build notes and reviews. build = my 0-10 estimate from written reviews (not a lab score).
const YT = 'https://www.youtube.com/watch?v=';
const INFO = {
  legion: {img:null, imgNote:'No photo for this one', build:7.5,
    buildText:'Material: aluminium lid over a plastic base (PC-ABS). One review says the plastic is on both top and bottom, and the full-aluminium look is on the OLED version, so confirm the lid in store. Reviewers call it rigid with little flex, but it does not feel like a metal laptop and it shows fingerprints. Easy to open and service.',
    pros:['Full 115 W graphics','Comfortable keyboard','Easy to service','1 TB and Office included'], cons:['Fans get loud while gaming','Screen is only ~300 nits IPS'],
    verdict:'The most recommended RTX 5060 laptop under ₹2 L in the guides I found.',
    yt:{main:{t:'Lenovo Legion 5 RTX 5060 + i7-13650HX in 2026', u:YT+'hVaM01806to', n:'Same processor and GPU as this one.'}, alt:{t:'The Gaming Laptop I’d Actually Buy in 2026 – Legion 5i Review', u:YT+'OgzIV-VAVq4'}},
    read:[['Notebookcheck review (RTX 5070 version, same chassis)','https://www.notebookcheck.net/Lenovo-Legion-5-15IRX10-gaming-laptop-review-Brilliant-OLED-and-RTX-5070-for-EUR1-499-approx-1-742.1147338.0.html'],['Notebookcheck: “best mainstream gamer”','https://www.notebookcheck.net/The-best-mainstream-gamer-in-2025-Lenovo-Legion-5-15-Laptop-Review.1047975.0.html']]},
  aw5060: {img:'img/aw5060.jpg', imgNote:'Store photo (price tag)', build:7.5,
    buildText:'Material: reviews disagree. One says anodised aluminium top and bottom (all-metal feel), another says aluminium mixed with good plastic on the lid and deck. Either way it is the most metal here, a step up from Dell G-series and below the Alienware x16. Sturdy, no flex reported.',
    pros:['Sturdy build','Great thermals','96 Wh battery, long life','32 GB RAM and sharp 2.5K screen'], cons:['Graphics held to ~80 W','Heavy (~2.5 kg)','Extreme fan mode is loud'],
    verdict:'Tom’s Hardware: “long on endurance, short on performance”. 91mobiles: “great thermals, good performance”.',
    yt:{main:{t:'Alienware 16 Aurora AC16250 RTX 5060 Review: Best Premium Gaming Laptop?', u:YT+'WoM7Vj5Sdh0', n:'Exact RTX 5060 model.'}, alt:{t:'Alienware’s Cheapest Gaming Laptop has a Big Flaw – Aurora 16 Review', u:YT+'l_S0M_cb0Ao', n:'The critical view. Watch this too.'}},
    read:[['Tom’s Hardware review','https://www.tomshardware.com/laptops/gaming-laptops/alienware-16-aurora-review'],['91mobiles review (India)','https://www.91mobiles.com/reviews/dell-alienware-16-aurora-ac16250-review/']]},
  omen: {img:'img/omen.jpg', imgNote:'Store photo (tag + keyboard)', build:6.5,
    buildText:'Material: mostly plastic. The only review of the OMEN 16 (am series) says the whole body is plastic but stable, with a slight dip in the lid under pressure. Notebookcheck says HP moved from an aluminium base to all plastic, so the deck flexes a little. Some sites claim an aluminium lid, but I couldn’t confirm it for this model.',
    pros:['Cool, quiet in Performance mode','Good battery life for a gaming laptop','24 GB RAM'], cons:['Graphics capped at 80 W','One RAM stick (slower)','Keyboard has 4 RGB zones, not per-key','“Slim” is not that slim'],
    verdict:'TechRadar: a good budget pick if the price is right, not very portable. Reviews are of the Omen 16 Slim, so check the exact model.',
    yt:{main:{t:'HP OMEN RTX 5060 + INTEL CORE ULTRA 7 255H', u:YT+'FdAWLQRfIM0', n:'Matches the chip on the tag.'}, alt:{t:'2025 OMEN 16 Slim Review', u:YT+'EefczWJitEE'}},
    read:[['TechRadar: Omen 16 Slim review','https://www.techradar.com/computing/gaming-laptops/hp-omen-16-slim'],['Notebookcheck: Omen 16 review','https://www.notebookcheck.net/The-best-budget-gamer-HP-Omen-16-laptop-review.1135455.0.html']]},
  loq: {img:'img/loq.jpg', imgNote:'Store photo (price tag)', build:6.5,
    buildText:'Material: all plastic (PC-ABS), lid included. Reviewers still call it sturdy for daily use, with a solid base and a lid better than expected for a budget model. Keyboard is liked.',
    pros:['Strong 100–115 W graphics','Good keyboard','Great value when cheaper'], cons:['Only 512 GB here','Small 60 Wh battery','Heavy for its class','Reviews flag “one hidden flaw”'],
    verdict:'LaptopMedia: “huge value, one hidden flaw”. PCWorld: “a speedy budget laptop with one big flaw”. At ₹1.80 L the value is gone.',
    yt:{main:{t:'LENOVO LOQ RTX 5060 + Ryzen 7 250 in 2026', u:YT+'wruKf6SW6po', n:'Exact chip match.'}, alt:{t:'LOQ 15 Review – A HUGE Late 2025 Update w/ RTX 5060', u:YT+'JcUQZQFTWhA'}},
    read:[['LaptopMedia review','https://laptopmedia.com/review/lenovo-loq-15-gen-10-15ahp10-review-huge-value-one-hidden-flaw/'],['PCWorld review','https://www.pcworld.com/article/2934656/lenovo-loq-15-review-3.html']]},
  aw5050: {img:'img/aw5050.jpg', imgNote:'Store photo (price tag)', build:7.5,
    buildText:'Same chassis as the Dell RTX 5060 version: aluminium-and-plastic mix (reviews disagree on how much metal). Sturdy.',
    pros:['Sturdy build','96 Wh battery','Lowest price here'], cons:['RTX 5050 is the weakest card','Heavy','Reports of sluggish everyday use'],
    verdict:'Reviewers call it the “budget Alienware”. Only ₹11,000 less than the RTX 5060 version.',
    yt:{main:{t:'Dell Alienware Aurora 16 RTX 5050 Review', u:YT+'Dl7-GYwoFLw', n:'Exact RTX 5050 model.'}, alt:{t:'Alienware 16 Aurora Gaming Laptop (2025) Review: A Top Contender!', u:YT+'XSdFBkQNKEU'}},
    read:[['Tom’s Hardware review (Aurora 16)','https://www.tomshardware.com/laptops/gaming-laptops/alienware-16-aurora-review']]}
};

const inr = n => n==null ? '—' : '₹' + n.toLocaleString('en-IN');
const gb = n => n>=1024 ? (n/1024)+' TB' : n+' GB';

// Metrics for the full table. better: 'hi' | 'lo' | null
const M = [
  ['Price','Price','price',inr,'lo'],
  ['Price','Price per speed point','_ppp',v=>v==null?'—':'₹'+Math.round(v).toLocaleString('en-IN'),'lo'],
  ['Graphics','Graphics card','gpu',v=>v,null],
  ['Graphics','Graphics power (TGP)','tgp',v=>v==null?'—':v+' W','hi'],
  ['Graphics','Graphics cores (CUDA)','cuda',v=>v.toLocaleString('en-IN'),'hi'],
  ['Graphics','Video memory','vram',v=>v+' GB GDDR7','hi'],
  ['Graphics','Est. game speed','speed',v=>v,'hi'],
  ['Processor','Processor','cpu',v=>v,null],
  ['Processor','Cores','cores',v=>v,'hi'],
  ['Processor','Threads','threads',v=>v,'hi'],
  ['Processor','Max speed','maxGHz',v=>v+' GHz','hi'],
  ['Memory','RAM','ram',v=>v+' GB','hi'],
  ['Memory','RAM type','ramNote',v=>v,null],
  ['Memory','Storage','storage',gb,'hi'],
  ['Screen','Size','screen',v=>v+'″','hi'],
  ['Screen','Resolution','res',v=>v||'—',null],
  ['Screen','Sharpness (pixels)','px',v=>v==null?'—':(v/1e6).toFixed(1)+' MP','hi'],
  ['Screen','Refresh rate','hz',v=>v==null?'—':v+' Hz','hi'],
  ['Screen','Brightness','nits',v=>v==null?'—':'~'+v+' nits','hi'],
  ['Body','Battery','battery',v=>v==null?'—':v+' Wh','hi'],
  ['Body','Weight','weight',v=>v==null?'—':'~'+v+' kg','lo'],
  ['Body','Body material','_mat',v=>v,null],
  ['Body','Build quality (my est. /10)','build',v=>v+' / 10','hi'],
  ['Software','Windows / Office','os',v=>v,null]
];
INFO.hx15 = {img:null, imgNote:'No photo for this one', build:5.5,
  buildText:'Material: aluminium lid, plastic everywhere else. Tom’s Hardware calls it “obvious cost-cutting” and says it flexes with minimal effort, twisting corner to corner. Another review says the middle of the keyboard tray bends while typing. LaptopMedia found the lid and deck flex under pressure but is fine for daily use.',
  pros:['Sharpest, brightest screen here: 2.5K, 180 Hz, 500 nits','Strongest CPU on paper (16 cores, 24 threads)','24 GB RAM and 1 TB'], cons:['Flexy plastic body (lid is aluminium)','GPU power varies from 55 to 115 W by config, so confirm it','Battery size not found','Real price is ₹1.77 L to ₹2.1 L, not the ₹1.5 L launch price'],
  verdict:'Digit’s review tested the RTX 5050 version and called it “strong foundations, but pricey”. Tom’s Hardware: strong gaming performance, but obvious cost-cutting. A Polish reviewer tested the 115 W RTX 5060 version.',
  yt:{main:{t:'HP HyperX Omen RTX 5060 + i7-14650HX', u:YT+'uwK1ToTKTdc', n:'Same chip and GPU. Not the AMD version.'}, alt:{t:'HP OMEN : RTX 5060 + i7 14th Gen 14650HX – New 15 Games Tested', u:YT+'_ZBVzUt0PkE'}},
  read:[['Tom’s Hardware: HyperX Omen 15 review','https://www.tomshardware.com/laptops/gaming-laptops/hyperx-omen-15-review'],['Digit review (RTX 5050 version)','https://www.digit.in/reviews/laptops/hp-hyperx-omen-15-ga0028tx-review-strong-foundations-but-pricey.html'],['Business Standard: launch details','https://www.business-standard.com/technology/gadgets/hp-launches-hyperx-omen-15-gaming-laptop-with-nvidia-rtx-5060-price-specs-126012700477_1.html']]};
INFO.phn = {img:null, imgNote:'No photo for this one', build:7,
  buildText:'Material not confirmed. Reviewers call it very well built and one of the thinnest 16-inch gaming bodies (about 18.9 mm), so expect a slim, light chassis. I found no test of flex or lid strength.',
  pros:['OLED screen, praised by reviewers','Strong 20-core CPU','Slim and light (~2.3 kg)','RTX 5060 measured near 115 W in one review'], cons:['Fans loud in turbo mode','Battery modest, size not found','Some bloatware, no webcam shutter','Price unclear: ₹1.57 L to ₹2.11 L, mostly out of stock'],
  verdict:'LaptopMedia: “OLED stunner, performance underdog”. One 2025 review measured the 5060 at a healthy 115 W. Reviews also cover the Ultra 9 and RTX 5050 versions, so check the model.',
  yt:{main:{t:'ACER PREDATOR HELIOS NEO 16S AI RTX 5060 + ULTRA 7 255HX', u:YT+'S1TgMGHYvRk', n:'Same chip and GPU.'}, alt:{t:'Acer Helios Neo 16S – Thin & Premium, But at What Cost?', u:YT+'tgmL9hPDf00'}},
  read:[['LaptopMedia review','https://laptopmedia.com/review/acer-predator-helios-neo-16s-ai-phn16s-71-review-oled-stunner-performance-underdog/'],['Notebookcheck: Helios Neo 16S AI (RTX 5060)','https://www.notebookcheck.net/Acer-Predator-Helios-Neo-16S-AI-PHN16S-71-RTX-5060.1188572.0.html']]};
const R = 'https://www.reliancedigital.in/product/';
const BUY = {
  legion:[['Reliance Digital (₹1,73,990)',R+'lenovo-legion5-15irx10-83ly00ncin-standard-laptop-intel-core-i7-13650hx16-gb1-tb-ssd8-gb-nvidia-geforce-rtx-5060windows-11-homemsoffice-home-2024-lenovo-ai-nowwuxga-3886-cm-153-inch-eclipse-black-mocu25-10045051'],['Amazon.in (variant with warranty)','https://www.amazon.in/Lenovo-i7-13650HX-Warranty-Accidental-Protection/dp/B0H7C3NSYH'],['Flipkart (~₹2,09,890)','https://www.flipkart.com/lenovo-legion-5-intel-core-i7-13650hx-16-gb-1-tb-ssd-windows-11-home-8-gb-graphics-nvidia-geforce-rtx-5060-15irx10-gaming-laptop/p/itm40a64dc7cfaed']],
  aw5060:[['Reliance Digital (~₹1,54,490)',R+'dell-alienware-16-aurora-ac-gaming-laptop-intel-core-7-240h8-gb1-tb-ssdrtx-5060-8gb-gddr7windows-11ms-office-hs-2024-office-365-full-hd-4191-cm-165-inch-interstellar-indigo-ml7wxw-9877167'],['Dell India','https://www.dell.com/en-in/shop/gaming-and-games/alienware-16-aurora-gaming-laptop/spd/alienware-aurora-ac16250-gaming-laptop/oan1625002201mino'],['Amazon.in','https://www.amazon.in/Alienware-16-Aurora-Laptop-AC16250-16-inch/dp/B0FBHXJG7K']],
  omen:[['Reliance Digital (~₹1,62,990)',R+'hp-omen-16-am0238tx-gaming-laptop-intel-core-ultra-7-255h24-gb1-tb-ssd8-gb-nvidia-geforce-rtx-5060-gpuwindows-11-homems-office-home-2024full-hd-409-cm-161-inch-shadow-black-black-chrome-logo-mnd3tr-9996310'],['HP India store (~₹1,84,499)','https://www.hp.com/in-en/shop/hp-omen-gaming-laptop-16-am0238tx-c25mtpa.html'],['Vijay Sales','https://www.vijaysales.com/p/251655/hp-omen-gaming-laptop-intel-core-ultra-7-24gb-ram-1tb-ssd-16-inch-40-62-cm-diagonal-2k-display-8gb-nvidia-geforce-rtx-5060-graphics-windows-11-ms-office-16-am0238tx'],['Amazon.in (~₹1,77,900)','https://www.amazon.in/HP-Upgradeable-Response-Office24-am0238tx/dp/B0G3V4R8LK']],
  loq:[['Lenovo India','https://www.lenovo.com/in/en/p/laptops/loq-laptops/lenovo-loq-15ahp10/len101q0012'],['Amazon.in (~₹2,01,990)','https://www.amazon.in/Lenovo-NVIDIA-Refresh-Windows-83JG00H1IN/dp/B0H6PX1T21'],['Flipkart (~₹2,00,990+)','https://www.flipkart.com/lenovo-loq-2025-amd-ryzen-7-octa-core-250-16-gb-512-gb-ssd-windows-11-home-8-graphics-nvidia-geforce-rtx-5060-15ahp10-gaming-laptop/p/itm56d4149067c03']],
  aw5050:[['Reliance Digital (~₹1,45,490)',R+'dell-alienware-16-gaming-laptop-intel-core-ultra-core-7-240h16-gb-ddr51-tb-ssdrtx-5050-graphicswindows-11ms-office-hs-2024-fhd-4191-cm-165-inch-interstellar-indigo-mlag8b-9878055'],['Flipkart (~₹1,62,990)','https://www.flipkart.com/dell-alienware-16-aurora-intel-core-7-240h-16-gb-1-tb-ssd-windows-11-home-8-gb-graphics-nvidia-geforce-rtx-5050-gaming-laptop/p/itmbb3037a877d68'],['Vijay Sales (out of stock)','https://www.vijaysales.com/p/244979/dell-alienware-16-aurora-gaming-laptop-intel-core-7-16gb-ram-1tb-storage-16-inch-40-64-cm-qhd-display-8gb-nvidia-geforce-rtx-5050-graphics-windows-11-ms-office-oan1625000801mino']]
};
BUY.hx15 = [['Reliance Digital (₹1,92,490, listed in stock)','https://www.reliancedigital.in/product/hp-omen-15-hyperx-15-ga0005tx-gaming-laptop-14th-gen-intel-core-i7-14650hx24-gb1-tb-ssd8-gb-nvidia-geforce-rtx-5060windows-11-homems-office-home-202425k-389-cm-153-inch-shadow-black-black-chrome-logo-mmw0sy-9988279'],['Flipkart (₹1,76,990 after offers)','https://www.flipkart.com/hp-hyperx-omen-intel-core-i7-14th-gen-14650-hx-24-gb-1-tb-ssd-windows-11-home-8-gb-graphics-nvidia-geforce-rtx-5060-15ga0005tx-gaming-laptop/p/itm0eff8c6ef94a7'],['Vijay Sales (₹1,99,490, out of stock)','https://www.vijaysales.com/p/258691/hp-hyperx-omen-gaming-laptop-14th-gen-intel-core-i7-24gb-ram-1tb-ssd-15-3-inch-38-86-cm-diagonal-2-5k-display-8gb-nvidia-geforce-rtx-5060-graphics-windows-11-15-ga0005tx'],['HP India (₹2,11,499)','https://www.hp.com/in-en/shop/listings/laptops?formfactor=notebook&graphics=nvidia-geforce-rtx-5060&segment=gaming']];
// Product / review photos from the web (credit shown on each). Sister models are labelled as such.
const WEB = {};
const MAT = {legion:'Aluminium lid, plastic base', aw5060:'Aluminium + plastic (reviews differ)', aw5050:'Aluminium + plastic (reviews differ)', omen:'Mostly plastic', loq:'All plastic (PC-ABS)', hx15:'Aluminium lid, plastic body, flexy', phn:'Not confirmed (slim, reviews say well built)'};
L.forEach(l => { l.web = WEB[l.id]; l._mat = MAT[l.id]; });
BUY.phn = [['Smartprix: compare Flipkart, Croma, Amazon (all out of stock there)','https://www.smartprix.com/laptops/acer-predator-helios-neo16s-ai-phn16s-71-ppd1vfujbmbl'],['Price history (Flipkart ₹2,11,013 on 15 Dec)','https://pricehistory.app/p/acer-predator-helios-neo-16s-ai-intel-57YQiHyp'],['Launch details (₹1,74,999 on Amazon at launch)','https://techstoriesindia.in/2025/07/acer-predator-helios-neo-16s-phn16s-71-amazon-india-price-specs/']];
L.forEach(l => { l._ppp = l.price / l.speed; Object.assign(l, INFO[l.id]); l.buy = BUY[l.id]; });

const state = {on:new Set(L.map(l=>l.id)), budget:200000, tab:'All', w:{game:5,work:3,mem:3,screen:3,body:3,build:3,value:4}};
const $ = id => document.getElementById(id);
const norm = (v,min,max,inv) => v==null ? 50 : (inv ? (max-v)/(max-min) : (v-min)/(max-min))*100;
const rng = k => { const a=L.map(l=>l[k]).filter(v=>v!=null); return [Math.min(...a),Math.max(...a)]; };

function cats(l){
  const [cmn,cmx]=rng('cores'), [tmn,tmx]=rng('threads'), [rmn,rmx]=rng('ram'), [smn,smx]=rng('storage');
  const [pmn,pmx]=rng('px'), [hmn,hmx]=rng('hz'), [bmn,bmx]=rng('battery'), [wmn,wmx]=rng('weight'), [prmn,prmx]=rng('price');
  return {
    game: l.speed,
    work: (norm(l.cores,cmn,cmx)+norm(l.threads,tmn,tmx))/2,
    mem:  (norm(l.ram,rmn,rmx)+norm(l.storage,smn,smx))/2,
    screen:(norm(l.px,pmn,pmx)+norm(l.hz,hmn,hmx))/2,
    body: (norm(l.battery,bmn,bmx)+norm(l.weight,wmn,wmx,true))/2,
    build: norm(l.build,rng('build')[0],rng('build')[1]),
    value: norm(l.price,prmn,prmx,true)
  };
}
const LABELS = {game:'Game speed',work:'Heavy work (CPU)',mem:'RAM & storage',screen:'Screen',body:'Battery & weight',build:'Build quality',value:'Low price'};

function visible(){ return L.filter(l => state.on.has(l.id) && l.price <= state.budget); }

function drawChips(){
  $('chips').innerHTML = L.map(l=>{
    const over = l.price > state.budget, on = state.on.has(l.id);
    return `<div class="chip ${on?'on':'off'} ${over?'over':''}" style="--c:${l.c}" data-id="${l.id}"><i></i><span><b>${l.short}</b><br><span class="sm mut">${inr(l.price)}</span></span></div>`;
  }).join('');
  document.querySelectorAll('.chip').forEach(e=>e.onclick=()=>{
    const id=e.dataset.id; state.on.has(id)?state.on.delete(id):state.on.add(id); drawAll();
  });
}

function drawSliders(){
  $('sliders').innerHTML = Object.keys(LABELS).map(k=>
    `<div><label>${LABELS[k]}: <b id="v_${k}">${state.w[k]}</b>/5</label><input type="range" min="0" max="5" step="1" value="${state.w[k]}" data-k="${k}"></div>`).join('');
  document.querySelectorAll('#sliders input').forEach(e=>e.oninput=()=>{
    state.w[e.dataset.k]=+e.value; $('v_'+e.dataset.k).textContent=e.value; drawRank();
  });
}

function drawRank(){
  const vis = visible();
  if(!vis.length){ $('rank').innerHTML='<span class="mut">No laptops selected or inside the budget.</span>'; return; }
  const tw = Object.values(state.w).reduce((a,b)=>a+b,0) || 1;
  const rows = vis.map(l=>{
    const c = cats(l); let s=0; for(const k in c) s += c[k]*state.w[k];
    return {l, score:s/tw, c};
  }).sort((a,b)=>b.score-a.score);
  $('rank').innerHTML = rows.map((r,i)=>`
    <div class="rk ${i===0?'first':''}">
      <span>${i===0?'🏆':i+1}</span><span class="nm">${r.l.short}</span>
      <div class="bar"><i style="width:${r.score}%;background:${r.l.c}"></i></div>
      <b>${Math.round(r.score)}</b>
    </div>`).join('');
}

function bar(label,val,max,color,fmt,est){
  return `<div class="m"><div class="t"><span>${label}</span><b>${val==null?'not confirmed':fmt(val)}${est?' <span class="tag est">estimate</span>':''}</b></div><div class="bar"><i style="width:${val==null?0:val/max*100}%;background:${color}"></i></div></div>`;
}

function drawGpu(){
  const vis=visible();
  const mx = k => Math.max(...L.map(l=>l[k]||0));
  $('gpu').innerHTML = [
    ['Graphics power (watts)','tgp',v=>v+' W',false],
    ['Graphics cores (CUDA)','cuda',v=>v.toLocaleString('en-IN'),false],
    ['Estimated game speed','speed',v=>v+' / 100',true]
  ].map(([t,k,f,est])=>`<div class="card"><b>${t}</b>${vis.map(l=>bar(l.short,l[k],mx(k),l.c,f,est&&0)).join('')}</div>`).join('') +
  `<div class="card"><b>What this means</b><ul>
    <li><b>Legion and LOQ</b> run the 5060 at full power (~115 W).</li>
    <li><b>Dell and OMEN</b> run the same chip at ~80 W, so they are slower.</li>
    <li><b>RTX 5050</b> has 23% fewer cores than the 5060.</li>
    <li>All use 8 GB GDDR7 and support DLSS 4.</li></ul></div>`;
}

function drawCpu(){
  const vis=visible(), mx=k=>Math.max(...L.map(l=>l[k]));
  $('cpu').innerHTML = [['Cores','cores',v=>v],['Threads','threads',v=>v],['Max speed','maxGHz',v=>v+' GHz']]
    .map(([t,k,f])=>`<div class="card"><b>${t}</b>${vis.map(l=>bar(l.short+' · '+l.cpu,l[k],mx(k),l.c,f)).join('')}</div>`).join('') +
    `<div class="card"><b>What this means</b><ul>
    <li>More cores and threads = faster video editing, coding and multitasking.</li>
    <li>For games, the graphics card matters more than the processor.</li>
    <li>Legion has the most threads (20). OMEN has the most cores (16).</li></ul></div>`;
}

function drawTable(){
  const vis=visible(), groups=['All',...new Set(M.map(m=>m[0]))];
  $('tabs').innerHTML = groups.map(g=>`<button class="${g===state.tab?'on':''}" data-g="${g}">${g}</button>`).join('');
  document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{state.tab=b.dataset.g;drawTable();});
  if(!vis.length){ $('tbl').innerHTML='<tr><td>Nothing to show.</td></tr>'; return; }
  let h = '<thead><tr><th></th>'+vis.map(l=>`<th><span class="dot" style="background:${l.c}"></span>${l.short}<small>${inr(l.price)}</small></th>`).join('')+'</tr></thead><tbody>';
  let last='';
  M.filter(m=>state.tab==='All'||m[0]===state.tab).forEach(([g,label,key,fmt,better])=>{
    if(state.tab==='All' && g!==last){ h+=`<tr class="g"><td colspan="${vis.length+1}">${g}</td></tr>`; last=g; }
    const nums = vis.map(l=>l[key]).filter(v=>typeof v==='number');
    const best = better && nums.length>1 ? (better==='hi'?Math.max(...nums):Math.min(...nums)) : null;
    const allSame = nums.length && nums.every(v=>v===nums[0]);
    h += `<tr><td>${label}</td>`+vis.map(l=>{
      const v=l[key], unconf = (l.conf && l.conf[key]===0) || v==null;
      const isBest = best!==null && !allSame && v===best && !(l.conf&&l.conf[key]===0);
      return `<td class="${isBest?'best':''} ${unconf?'q':''}">${v==null?'not confirmed':fmt(v)}${(l.conf&&l.conf[key]===0&&v!=null)?' ?':''}</td>`;
    }).join('')+'</tr>';
  });
  $('tbl').innerHTML = h+'</tbody>';
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ytCard = (y,main) => `<a class="yt ${main?'main':''}" href="${esc(y.u)}" target="_blank" rel="noopener noreferrer"><span class="play">▶</span><span><b>${main?'Best match: ':'Also: '}${esc(y.t)}</b>${y.n?`<br><span class="sm mut">${esc(y.n)}</span>`:''}</span></a>`;
function photos(l){
  const p = [];
  if (l.web) p.push({s:l.web.s, n:l.web.n, k:'web'});
  if (l.img) p.push({s:l.img, n:l.imgNote, k:'store'});
  if (!p.length) return `<div class="noimg">📷<br>${esc(l.imgNote)}</div>`;
  return `<div class="phs n${p.length}">` + p.map(x=>`<figure class="${x.k}"><img src="${esc(x.s)}" alt="${esc(l.name)}" loading="lazy"><figcaption>${esc(x.n)}</figcaption></figure>`).join('') + '</div>';
}
function drawCards(){
  $('cards').innerHTML = visible().map(l=>`
  <div class="lc" style="--c:${l.c}">
    <div class="ph">${photos(l)}</div>
    <div class="bd">
      <h3><span class="dot" style="background:${l.c}"></span>${esc(l.name)}</h3>
      <div class="pr">${inr(l.price)} <span class="tag est">build ${l.build}/10 (my est.)</span></div>
      <p class="sm"><b>Build:</b> ${esc(l.buildText)}</p>
      <div class="pc"><div><b class="up">Good</b><ul>${l.pros.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div>
      <div><b class="dn">Not so good</b><ul>${l.cons.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div></div>
      <p class="sm"><b>Reviewers say:</b> ${esc(l.verdict)}</p>
      ${ytCard(l.yt.main,true)}${ytCard(l.yt.alt,false)}
      <div class="buy"><b>Where to buy</b>${l.buy.map(b=>`<a href="${esc(b[1])}" target="_blank" rel="noopener noreferrer">${esc(b[0])} ↗</a>`).join('')}</div>
      <p class="sm" style="margin-bottom:0"><b>Read:</b> ${l.read.map(r=>`<a href="${esc(r[1])}" target="_blank" rel="noopener noreferrer">${esc(r[0])}</a>`).join(' · ')}</p>
    </div>
  </div>`).join('') || '<span class="mut">No laptops selected or inside the budget.</span>';
}
function drawAll(){ drawChips(); drawRank(); drawCards(); drawGpu(); drawCpu(); drawTable(); }
$('budget').oninput = e => { state.budget=+e.target.value; $('bv').textContent = state.budget>=200000?'₹2,00,000 (no limit)':inr(state.budget); drawAll(); };
$('bv').textContent='₹2,00,000 (no limit)';
drawSliders(); drawAll();
