document.documentElement.classList.add("js");
/* The Library — shared script, loaded in <head> on every page.
   DATA is in LIB below: hours, deals and the menu.
   Each menu item is: ["Name", "Price", "Description", ""]
   Pages call the fill functions right after the element they fill,
   so content is in place before the first paint and nothing jumps in later. */
/* =========================== DATA (edit here) =========================== */
// Hours: [open, close] in 24h decimals. Close past midnight = add 24 (2am = 26). Order: Sun..Sat
const LIB = {
    /* Slideshow on the home page, in order: [file in img/ (no .webp), short name for the dots, alt text]. Each photo has a -900 copy for phones */
    photos:[
      ["slide-05-patio-walk","The patio walk","The brick walk out front, with planters, patio tables and garland on the iron fence"],
      ["slide-07-bar-chalkboards","Chalkboards over the bar","The bar with chalkboards and string lights above the taps"],
      ["slide-14-dining-room-tree","The dining room at Christmas","The dining room under string lights, with a Christmas tree in the front corner"],
      ["slide-08-sign","The sign out front","The Library Bar & Grill sign on the brick wall under the green awning"],
      ["slide-10-taps","Taps & top shelf","Draft tap handles in front of the top-shelf bottles"],
      ["slide-11-long-room","The long room","A row of booths running back toward a small Christmas tree"],
      ["slide-01-front-door","The front door","The Library's front door under the green awning, with patio tables along the brick walk"],
      ["slide-03-dining-room","The dining room","The wood-paneled dining room with holiday garland and lit chalkboards"],
      ["slide-02-bar","The bar","The long wooden bar with a lamp on the counter and the tap handles behind it"],
      ["slide-09-chalkboard-wall","Booths by the chalkboard","Wood booths under a lit chalkboard and framed pictures"],
      ["slide-13-front-heaters","Out front","Patio heaters and tables outside the front windows"],
      ["slide-06-holiday-booths","Decked for the holidays","Booths under red and green garland and hanging plants"]
    ],
    hours:[[10,24],[11,24],[11,24],[11,24],[11,24],[11,26],[10,26]],
    /* Deals, checked against the printed menu and the chalkboards in the bar (Dec 2026) */
    deals:[
      {tag:"Every day · 3–6pm", title:"Happy Hour", text:"$2 off every draft beer and house wine", ink:"yellow"},
      {tag:"Happy hour · dine-in", title:"$7 Pizza & ½ Price Nachos", text:"Any 10\" pizza for $7 when you buy a drink, plus half-price nachos", ink:"pink"},
      {tag:"All day Sunday", title:"Sunday Slice Deal", text:"$7 pizzas from open to close, no happy hour required", ink:"green"},
      {tag:"Every Tuesday", title:"$2 Tuesdays", text:"$2 Twisted Teas and $2 chambongs. Ask your bartender what else is $2 this week.", ink:"blue"},
      {tag:"Made in Oklahoma", title:"MIO Beer Flights", text:"Pick any 4 Oklahoma drafts. Price varies slightly", ink:"yellow"},
      {tag:"Seasonal specials", title:"Seasonal Shots & Drinks", text:"New flavors every season. Ask what's pouring now.", ink:"pink"},
    ],
    menu:[
      {cat:"Appetizers", items:[
        ["House Made Salsa","4.95","served with chips",""],
        ["Made-to-order Guacamole","9.95","served with chips & salsa",""],
        ["Spinach Queso Dip","10.95","served with chips & salsa","Staff pick"],
        ["Roasted Garlic Hummus","8.95","served with toast points & carrots",""],
        ["Sourdough Pretzel","5.95 / 10.95","one or two pretzels, with your choice of IPA mustard, beer cheese, or ranch",""],
        {h:"Nachos · served with pico de gallo & salsa"},
        ["Cheese Only","9.95","half order 5.50",""],
        ["Veggie","11.95","green pepper, onion, mushrooms, tomatoes & black olives · half 6.95",""],
        ["Chicken","13.95","half order 7.95",""],
        ["House-smoked Pulled Pork","12.95","half order 7.50",""],
        ["Homemade Pot Roast","13.95","half order 7.95",""],
        {h:"Quesadillas · served with salsa"},
        ["Veggie","10.95","cheese, green peppers, red onions, black olives, mushrooms & tomatoes",""],
        ["Chicken","12.95","chicken, cheese, green peppers, red onions & tomatoes",""],
        ["House-smoked Pulled Pork","12.95","pulled pork, cheese, green peppers, red onions & tomatoes",""],
        ["Homemade Pot Roast","12.95","roast, cheese, green peppers, red onions & tomatoes",""]
      ]},
      {cat:"Salads & Soups", note:"Dressings: ranch, honey mustard, Italian, balsamic & oil, or raspberry vinaigrette.", items:[
        ["Library Salad","10.95","greens, cheese, tomatoes & mushrooms · add blackened chicken $4",""],
        ["Dinner Salad","5.95","greens, cheese, tomatoes & mushrooms",""],
        ["Pot Roast in a Bread Bowl","11.95","chunks of roast, gravy, green beans, corn & carrots simmering in our baked sourdough bowl",""],
        ["Soup in a Bread Bowl","10.95","ask your server what we have today",""]
      ]},
      {cat:"Burgers & Sammies", note:"All sandwiches and burgers come with a pickle spear, potato chips and appropriate fixins.", items:[
        ["Library Cheeseburger","11.95","Angus beef, cheddar cheese & all the proper veggies",""],
        ["The Onion Cheeseburger","11.95","Angus beef, American cheese & caramelized onion",""],
        ["Mushroom Swiss Burger","12.95","the Swiss deserve no credit for this one",""],
        ["Short Rib Grilled Cheese","13.95","Monterey, cheddar, caramelized onion, arugula",""],
        ["Parmesan Buttered Grilled Cheese","10.95","Monterey & cheddar",""],
        ["Mushroom Grilled Cheese","11.95","wild mushroom & arugula",""],
        ["Pot Roast Sliders","12.95","topped with truffle oil mashed new potatoes & onion tanglers · does not come with chips or pickle",""],
        ["House Smoked Pulled Pork Sandwich","10.95","topped with slaw, pickled red onion & BBQ sauce",""]
      ]},
      {cat:"Pizzas", note:"10\" pizzas with the freshest ingredients on a hand-rolled dough seasoned with olive oil, fresh herbs & cornmeal.", items:[
        ["Four Cheese","11.95","blended romano, parmesan, mozzarella & provolone",""],
        ["Tomato, Basil & Garlic","11.95","ripe red tomatoes over fresh cut basil & house-roasted garlic",""],
        ["Veggie Pie","11.95","black olives, red onions, mushrooms, tomatoes & green peppers",""],
        ["Pepperoni","12.95","generous amounts of thinly-sliced, spicy pepperoni",""],
        ["Italian Sausage","12.95","a hearty helping of chunky, crumbled sausage",""],
        ["Combo Pizza","13.95","take the Veggie Pie & add Italian sausage & pepperoni",""],
        ["BBQ Chicken","13.95","a tangy blend of chicken, bacon, cilantro & BBQ sauce",""],
        ["Chicken Alfredo","13.95","blackened chicken, mushrooms & a very creamy alfredo sauce",""]
      ]},
      {cat:"Sweets", items:[
        ["La Baguette's Chocolate Delight","6.95","à la mode",""],
        ["Salted Caramel Pretzel","5.95","chocolate or hot caramel sauce",""],
        ["Eli's New York Style Cheesecake","5.95","strawberry sauce",""]
      ]},
      {cat:"Draft Beer", group:"bar", note:"Happy hour every day 3–6pm: every draft is $2 less than the printed price.", items:[
        {h:"Light"},
        ["Anthem Pollinator Pilsner","5.5","",""],["Michelob Ultra","4","",""],["Pabst Blue Ribbon","4","",""],
        ["Boulevard Tank 7 (10 oz)","6","",""],["Stella Artois","6","",""],["Blue Moon","5.5","",""],
        ["Boulevard Wheat","5.5","",""],["Anthem Golden One","5.5","",""],["Cowboy Cold","5.5","",""],
        ["Stonecloud Neon Sunshine","7","",""],["Pacifico","5.5","",""],["Yuengling","5.5","",""],["Corona Premier","5.5","",""],
        {h:"Pale"},
        ["Founders All Day IPA","6","",""],["COOP F5 IPA","7","",""],["Sierra Nevada Pale Ale","7","",""],
        ["Roughtail ERWO","7","",""],["Stonecloud Astrodog IPA","7","",""],["Skydance Fancy Dance IPA","7","",""],
        {h:"Amber"},
        ["COOP DNR (10 oz)","8","",""],["Shiner Bock","6","",""],["Abita Amber","8","",""],
        ["Skydance NDN Amber","6","",""],["Big Sky Moose Drool","5.5","",""],
        {h:"Dark"},
        ["Left Hand Milk Stout (10 oz)","7","",""],["Guinness","7","",""],["Prairie Bomb (10 oz)","8","",""],
        {h:"Fruit"},
        ["Lindeman's Framboise (10 oz)","11","",""],["Anthem Super Fancy","6","",""],
        ["Prairie Rainbow Sherbet","6","",""],["Angry Orchard","5.5","",""],
        {h:"Rotators"},
        ["Prairie Brewing Rotator","MKT","",""],["405 Brewing Rotator","MKT","",""],["Random Rotator","MKT","",""],
        {h:"MIO · Made in Oklahoma beer flights"},
        ["Pick any 4","Varies","Anthem Golden One, Stonecloud Neon Sunshine, COOP DNR, Anthem Super Fancy, Prairie Rainbow Sherbet, COOP F5 IPA, Roughtail ERWO, Stonecloud Astrodog IPA, Skydance Fancy Dance IPA, Anthem Pollinator Pilsner, Prairie Bomb, Prairie Brewing Rotator, 405 Brewing Rotator",""]
      ]},
      {cat:"Bottles & Cans", group:"bar", items:[
        ["Miller Lite","4","",""],["Coors Lite","4","",""],["Dos Equis","5","",""],["COOP Schooner","6","",""],
        ["Fat Tire","5","",""],["Red Stripe","5","",""],["Negra Modelo","5","",""],["Dogfish Head SeaQuench","6","",""],
        ["Austin Pineapple","6","",""],["NUTRL Seltzer","6","",""],["Estrella Damm Daura","5","gluten free",""]
      ]},
      {cat:"Wine", group:"bar", note:"Prices are glass / bottle.", items:[
        {h:"White"},
        ["Kendall Jackson Chardonnay","11 / 42","",""],["Riff Pinot Grigio","9.5 / 36","",""],
        ["Atlantique Sauvignon Blanc","8.5 / 33","",""],["Wente Riesling","9 / 34","",""],
        ["And Why Am I Mr. Pink Rosé","41","bottle",""],["Brut Opera Prima","4 / 17","",""],
        {h:"Red"},
        ["Pullus Halozan Red Wine","9 / 34","",""],["Bodini Malbec","7 / 26","",""],["Pavette Pinot Noir","33","bottle",""],
        ["Colores Del Sol Malbec","30","bottle",""],["Ultraviolet Cab Sauvignon","8 / 31","",""],["Carnivor Zinfandel","7 / 27","",""],
        {h:"Canned (2 glasses) & house (Angeline)"},
        ["The Pinot Project Rosé","12","per can",""],["The Pinot Project Pinot Noir","12","per can",""],
        ["House Chardonnay (Angeline)","7","glass",""],["House Cabernet Sauvignon (Angeline)","7","glass",""]
      ]}
    ]
};
const DAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
/* Shifts for the job application availability grid */
const SHIFTS=[["AM","10am–2pm"],["PM","2–6pm"],["Eve","6–10pm"],["Late","10pm–close"]];
const AV_DAYS=[1,2,3,4,5,6,0];

/* =========================== LOGIC =========================== */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function fmt(h){const hh=((h%24)+24)%24, m=Math.round((hh%1)*60), H=Math.floor(hh);
  if(H===0&&m===0) return "midnight"; const ap=H<12?"am":"pm", h12=H%12||12; return h12+(m?":"+String(m).padStart(2,"0"):"")+ap;}
function chicagoNow(){const d=new Date(new Date().toLocaleString("en-US",{timeZone:"America/Chicago"}));return {day:d.getDay(),h:d.getHours()+d.getMinutes()/60};}
function status(){
  const {day,h}=chicagoNow(), hrs=LIB.hours, y=(day+6)%7;
  if(hrs[y][1]>24 && h<hrs[y][1]-24) return {open:true,short:"Open now",text:"until "+fmt(hrs[y][1])};
  const [o,c]=hrs[day];
  if(h>=o && h<c) return {open:true,short:"Open now",text:"until "+fmt(c)};
  if(h<o) return {open:false,short:"Closed",text:"opens at "+fmt(o)};
  return {open:false,short:"Closed",text:"opens tomorrow at "+fmt(hrs[(day+1)%7][0])};
}
function paintStatus(){
  const s=status();
  document.querySelectorAll("[data-status]").forEach(el=>{
    el.innerHTML=`<b>${s.short}</b> <span>${s.text}</span>`;
    el.className=(el.dataset.status||"status")+" "+(s.open?"is-open":"is-closed");
  });
}

/* ----- inline fillers (called right after their element) ----- */
function fillStatus(){paintStatus()}
function fillSpecials(){
  $("specials-list").innerHTML=LIB.deals.map(d=>`<li class="deal ink-${d.ink}"><p class="deal-tag">${esc(d.tag)}</p><h3>${esc(d.title)}</h3><p>${esc(d.text)}</p></li>`).join("");
}

/* Menu: every chapter on one scrolling page, with a sticky list of chapters on the left */
const NUMS=["I","II","III","IV","V","VI","VII","VIII","IX","X"];
function itemHTML(it){
  if(it.h) return `<h3 class="m-sub">${esc(it.h)}</h3>`;
  const [n,p,d,t]=it;
  return `<div class="m-item"><p class="m-row"><span class="m-name">${esc(n)}</span>${t?`<span class="tag" aria-hidden="true">${esc(t)}</span>`:""}${p?`<span class="m-lead" aria-hidden="true"></span><span class="m-price">${esc(p)}</span>`:""}</p>${d?`<p class="m-desc">${esc(d)}</p>`:""}</div>`;
}
function menuHTML(i){
  const cat=LIB.menu[i];
  return `<section class="m-ch" id="ch-${i}" aria-labelledby="ch-${i}-h"><p class="m-chapter">Chapter ${NUMS[i]}</p><h2 class="m-title" id="ch-${i}-h">${esc(cat.cat)}</h2>`+
    (cat.note?`<p class="m-note">${esc(cat.note)}</p>`:"")+`<div class="m-items">`+cat.items.map(itemHTML).join("")+`</div></section>`;
}
function fillMenuTabs(){
  const link=(c,i)=>`<a href="#ch-${i}" data-ch="${i}"${i===0?' aria-current="true"':""}><span class="tab-no">${NUMS[i]}</span>${esc(c.cat)}</a>`;
  const groups=[["From the kitchen",c=>c.group!=="bar"],["From the bar",c=>c.group==="bar"]];
  $("m-tabs").innerHTML=groups.map(([label,test])=>`<p class="side-lab">${label}</p>`+LIB.menu.map((c,i)=>test(c)?link(c,i):"").join("")).join("");
}
function fillMenu(){ $("m-body").innerHTML=LIB.menu.map((c,i)=>menuHTML(i)).join(""); }
/* Highlight the chapter being read */
function menuSpy(){
  const side=$("m-tabs"); if(!side||!("IntersectionObserver" in window)) return;
  const mark=i=>side.querySelectorAll("a").forEach(a=>a.toggleAttribute("aria-current",+a.dataset.ch===i));
  const seen=new Map();
  const spy=new IntersectionObserver(es=>{
    es.forEach(e=>seen.set(+e.target.id.slice(3),e.isIntersecting));
    const on=[...seen].filter(([,v])=>v).map(([k])=>k).sort((a,b)=>a-b);
    if(on.length) mark(on[0]);
  },{rootMargin:"-140px 0px -55% 0px"});
  document.querySelectorAll(".m-ch").forEach(s=>spy.observe(s));
  side.addEventListener("click",e=>{const a=e.target.closest("a"); if(a) mark(+a.dataset.ch)});
}
/* Slideshow: a native sideways scroller, one photo at a time */
function fillSlides(){
  const n=LIB.photos.length;
  $("sl-track").innerHTML=LIB.photos.map(([f,cap,alt],i)=>`<figure class="sl" role="group" aria-roledescription="slide" aria-label="${i+1} of ${n}"><img src="img/${f}.webp" srcset="img/${f}-900.webp 900w, img/${f}.webp 1600w" sizes="(max-width:1240px) 100vw, 1180px" width="1600" height="1067" alt="${esc(alt)}"${i?' loading="lazy"':""} decoding="async"></figure>`).join("");
  $("sl-dots").innerHTML=LIB.photos.map((p,i)=>`<button type="button" aria-label="Photo ${i+1}: ${esc(p[1])}"${i?"":' aria-current="true"'}></button>`).join("");
}
function initSlides(){
  const track=$("sl-track"); if(!track) return;
  const dots=[...$("sl-dots").children], n=dots.length, DELAY=4000;
  const at=()=>Math.round(track.scrollLeft/track.clientWidth);
  const go=i=>track.scrollTo({left:((i+n)%n)*track.clientWidth});
  track.addEventListener("scroll",()=>{const i=at(); dots.forEach((d,j)=>d.toggleAttribute("aria-current",j===i))},{passive:true});
  /* Autoplay: next photo every 4 seconds. It waits while someone hovers or is using it,
     restarts the countdown after a tap or swipe, and only runs while the slideshow is on screen.
     It stays off for people who turn motion off in their device settings. */
  const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer=null, hold=false, seen=false;
  const tick=()=>{ if(!hold && seen && !document.hidden) go(at()+1); };
  const restart=()=>{ if(still) return; clearInterval(timer); timer=setInterval(tick,DELAY); };
  const nav=i=>{go(i); restart();};
  document.querySelector(".sl-prev").addEventListener("click",()=>nav(at()-1));
  document.querySelector(".sl-next").addEventListener("click",()=>nav(at()+1));
  dots.forEach((d,i)=>d.addEventListener("click",()=>nav(i)));
  track.addEventListener("keydown",e=>{if(e.key==="ArrowRight"){e.preventDefault();nav(at()+1)} if(e.key==="ArrowLeft"){e.preventDefault();nav(at()-1)}});
  track.addEventListener("touchend",restart,{passive:true});
  const box=$("slides");
  box.addEventListener("mouseenter",()=>hold=true); box.addEventListener("mouseleave",()=>{hold=false;restart()});
  box.addEventListener("focusin",()=>hold=true); box.addEventListener("focusout",()=>{hold=false;restart()});
  if("IntersectionObserver" in window){ new IntersectionObserver(es=>{seen=es[0].isIntersecting},{threshold:.4}).observe(box); } else seen=true;
  restart();
}

/* Hours, grouped: days in a row with the same hours share one line */
function hourGroups(){
  const groups=[];
  [1,2,3,4,5,6,0].forEach(i=>{const h=LIB.hours[i], g=groups[groups.length-1];
    if(g&&g.h[0]===h[0]&&g.h[1]===h[1]) g.days.push(i); else groups.push({h,days:[i]});});
  return groups.map(g=>({days:g.days, label:g.days.length>1?DAYS[g.days[0]].slice(0,3)+"–"+DAYS[g.days[g.days.length-1]].slice(0,3):DAYS[g.days[0]].slice(0,3), time:fmt(g.h[0])+" – "+fmt(g.h[1])}));
}
/* Visit page hours card. Today's line is bold */
function fillHours(){
  const today=chicagoNow().day;
    $("hours").innerHTML=[1,2,3,4,5,6,0].map(i=>`<div${i===today?' class="today"':""}><dt>${DAYS[i]}</dt><dd>${fmt(LIB.hours[i][0])} – ${fmt(LIB.hours[i][1])}</dd></div>`).join("");
}
/* Footer hours, on every page */
function fillFootHours(){
$("foot-hours").innerHTML=hourGroups().map(g=>`<li><span>${g.label}</span><span class="t">${g.time}</span></li>`).join("");
}

/* Job application: availability grid */
function fillAvail(){
  const head=`<thead><tr><td></td>${SHIFTS.map(([s,t])=>`<th scope="col"><button type="button" class="col-toggle" data-col="${s}" aria-label="Mark ${s} every day">${s}<small>${t}</small></button></th>`).join("")}</tr></thead>`;
  const rows=AV_DAYS.map(d=>{const dn=DAYS[d];
    return `<tr><th scope="row"><button type="button" class="row-toggle" data-row="${dn.slice(0,3)}" aria-label="Mark all of ${dn}">${dn.slice(0,3)}</button></th>`+
      SHIFTS.map(([s,t])=>`<td><label class="slot"><input type="checkbox" name="avail" value="${dn.slice(0,3)} ${s}" aria-label="${dn} ${s}, ${t}"><span aria-hidden="true"></span></label></td>`).join("")+`</tr>`;}).join("");
  $("avail").innerHTML=head+`<tbody>${rows}</tbody>`;
}
function availCount(){
  const on=[...document.querySelectorAll('input[name="avail"]:checked')];
  const days=new Set(on.map(c=>c.value.split(" ")[0])).size;
  $("avail-count").textContent=on.length?`${on.length} shift${on.length>1?"s":""} across ${days} day${days>1?"s":""}`:"No shifts marked yet";
  $("avail-count").classList.toggle("has",on.length>0);
  if(on.length) $("avail-err").hidden=true;
  return on;
}

/* ----- behaviour, once the page has parsed ----- */
document.addEventListener("DOMContentLoaded",()=>{
  menuSpy();
  initSlides();

  const sendMail=(subject,data)=>fetch("https://formsubmit.co/ajax/john@gldining.com",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({_subject:subject,_template:"table",_captcha:"false",...data})}).catch(()=>{});
  const form=$("jobForm");
  if(form){
    const grid=$("avail");
    grid.addEventListener("change",availCount);
    grid.addEventListener("click",e=>{
      const b=e.target.closest(".row-toggle,.col-toggle"); if(!b) return;
      const boxes=[...grid.querySelectorAll('input[name="avail"]')].filter(c=>b.dataset.row?c.value.startsWith(b.dataset.row+" "):c.value.endsWith(" "+b.dataset.col));
      const all=boxes.every(c=>c.checked); boxes.forEach(c=>c.checked=!all); availCount();
    });
    $("avail-clear").addEventListener("click",()=>{grid.querySelectorAll("input").forEach(c=>c.checked=false);availCount();});
    form.addEventListener("submit",e=>{
      e.preventDefault();
      if(!form.reportValidity()) return;
      const on=availCount();
      if(!on.length){ $("avail-err").hidden=false; $("avail-err").scrollIntoView({block:"center",behavior:"smooth"}); grid.querySelector("input").focus({preventScroll:true}); return; }
      const name=$("job-name").value.trim().split(" ")[0]||"friend";
      const byDay={}; on.forEach(c=>{const [d,s]=c.value.split(" ");(byDay[d]=byDay[d]||[]).push(s)});
      $("card-name").textContent=$("job-name").value.trim();
      $("card-role").textContent=form.role.value;
      $("card-start").textContent=$("job-start").value?new Date($("job-start").value+"T12:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}):"Whenever works";
      $("card-hours").textContent=$("job-hours").value;
      $("card-cant").textContent=$("job-cant").value.trim()||"Nothing listed";
      $("card-avail").innerHTML=Object.entries(byDay).map(([d,s])=>`<li><b>${d}</b> ${s.join(", ")}</li>`).join("");
      $("card-hi").textContent=`Thanks, ${name}.`;
      sendMail("New job application: "+$("job-name").value.trim(),{...Object.fromEntries(new FormData(form)),name:$("job-name").value.trim(),email:$("job-email").value.trim(),phone:$("job-phone").value.trim(),role:form.role.value,availability:Object.entries(byDay).map(([d,s])=>d+": "+s.join(", ")).join(" | "),cant_work:$("job-cant").value.trim(),start_date:$("job-start").value,hours_per_week:$("job-hours").value});
      form.hidden=true; $("jobDone").hidden=false; $("jobDone").focus(); window.scrollTo({top:$("jobDone").offsetTop-90,behavior:"smooth"});
    });
    /* "Please explain" boxes open only on the answer that needs explaining (Yes, or No where marked data-on="No") */
    form.addEventListener("change",e=>{const r=e.target; if(r.type!=="radio") return;
      const box=form.querySelector(`.explain[data-for="${r.name}"]`); if(box) box.hidden=r.value!==(box.dataset.on||"Yes");});
    $("again").addEventListener("click",()=>{$("jobDone").hidden=true; form.hidden=false; $("job-name").focus();});
    availCount();
  }

  /* Contact page request slip (class demo: nothing is sent) */
  const slip=$("slipForm");
  if(slip){
    slip.addEventListener("submit",e=>{
      e.preventDefault(); if(!slip.reportValidity()) return;
      $("slip-hi").textContent=`Thanks, ${$("s-name").value.trim().split(" ")[0]||"friend"}.`;
      sendMail("New message from the website",{name:$("s-name").value.trim(),email:$("s-email").value.trim(),topic:(slip.querySelector('input[name="topic"]:checked')||{}).value||"",message:$("s-msg").value.trim()});
      slip.hidden=true; $("slipDone").hidden=false; $("slipDone").focus();
    });
    $("slip-again").addEventListener("click",()=>{slip.reset(); $("slipDone").hidden=true; slip.hidden=false; $("s-name").focus();});
  }

  setInterval(paintStatus,60000);
  requestAnimationFrame(()=>document.documentElement.classList.add("ready"));

  /* Scroll reveals: only for things below the fold at load, so the first paint never moves */
  if(!("IntersectionObserver" in window)) return;
  const steps=[0,70,130,180];
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
  const below=el=>el.getBoundingClientRect().top>innerHeight;
  document.querySelectorAll("[data-reveal]").forEach(g=>{let n=0;
    g.querySelectorAll(g.dataset.reveal).forEach(el=>{ if(!below(el)) return;
      el.classList.add("reveal"); el.style.setProperty("--d",(steps[n++]??180)+"ms"); io.observe(el);});});
});
