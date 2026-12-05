document.documentElement.classList.add("js");
/* The Library — shared script, loaded in <head> on every page.
   DATA is in LIB below: menu, hours, specials, address, phone.
   Each menu item is: ["Name", "Price", "Description", "V GF"]
   Pages call the fill functions inline, right after the element they fill,
   so content is in place before the first paint and nothing jumps in later. */
/* =========================== DATA (edit here) =========================== */
// Hours: [open, close] in 24h decimals. Close past midnight = add 24 (2am = 26). Order: Sun..Sat
const LIB = {
    name:"The Library", eyebrow:"GL Dining · Across from campus", sub:"Bar & Grill · Est. 1920",
    lede:"An English-style meeting house in a 1920s home on Boyd Street. Hand-rolled pizzas, pub grub, a deep draft list and a shady patio, heated in winter and misted in summer.",
    addr:"607 W Boyd St, Norman, OK 73069", phone:"(405) 366-7465",
        gallery:["img/front-entrance.webp","img/sign-close.webp"],
    hours:[[10,24],[11,24],[11,24],[11,24],[11,24],[11,26],[10,26]],
    specials:[
      {img:"img/bar-chalkboards.webp", title:"Happy Hour", when:"Every day · 3:00–6:00 pm", text:"½ price pizzas with a beverage purchase, and every draft beer is $2 off the menu price."},
      {img:"img/bar-taps.webp", title:"MIO Beer Flights", when:"Made in Oklahoma", text:"Pick any 4 Oklahoma drafts, from Anthem, Stonecloud, COOP, Prairie, Roughtail, Skydance and 405 Brewing. Price varies slightly."}
    ],
    menuNote:"10\" hand-rolled pizzas · sandwiches come with pickle spear & chips",
    menu:[
      {cat:"Appetizers", items:[
        ["House Made Salsa","4.95","served with chips",""],
        ["Made-to-order Guacamole","9.95","served with chips & salsa",""],
        ["Spinach Queso Dip","10.95","served with chips & salsa",""],
        ["Roasted Garlic Hummus","8.95","served with toast points & carrots",""],
        ["Sourdough Pretzel","5.95 / 10.95","one or two, with IPA mustard, beer cheese, or ranch",""],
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
        ["Pot Roast in a Bread Bowl","11.95","chunks of roast, gravy, green beans, corn & carrots in our baked sourdough bowl",""],
        ["Soup in a Bread Bowl","10.95","ask your server what we have today",""]
      ]},
      {cat:"Burgers & Sammies", note:"All sandwiches and burgers come with a pickle spear, potato chips and appropriate fixins.", items:[
        ["Library Cheeseburger","11.95","Angus beef, cheddar & all the proper veggies",""],
        ["The Onion Cheeseburger","11.95","Angus beef, American cheese & caramelized onion",""],
        ["Mushroom Swiss Burger","12.95","the Swiss deserve no credit for this one",""],
        ["Short Rib Grilled Cheese","13.95","Monterey, cheddar, caramelized onion, arugula",""],
        ["Parmesan Buttered Grilled Cheese","10.95","Monterey & cheddar",""],
        ["Mushroom Grilled Cheese","11.95","wild mushroom & arugula",""],
        ["Pot Roast Sliders","12.95","truffle oil mashed new potatoes & onion tanglers (no chips or pickle)",""],
        ["House Smoked Pulled Pork Sandwich","10.95","slaw, pickled red onion & BBQ sauce",""]
      ]},
      {cat:"Pizzas", note:"10\" pizzas on hand-rolled dough seasoned with olive oil, fresh herbs & cornmeal.", items:[
        ["Four Cheese","11.95","romano, parmesan, mozzarella & provolone",""],
        ["Tomato, Basil & Garlic","11.95","ripe red tomatoes over fresh cut basil & house-roasted garlic",""],
        ["Veggie Pie","11.95","black olives, red onions, mushrooms, tomatoes & green peppers",""],
        ["Pepperoni","12.95","generous amounts of thinly-sliced, spicy pepperoni",""],
        ["Italian Sausage","12.95","a hearty helping of chunky, crumbled sausage",""],
        ["Combo Pizza","13.95","the Veggie Pie plus Italian sausage & pepperoni",""],
        ["BBQ Chicken","13.95","chicken, bacon, cilantro & BBQ sauce",""],
        ["Chicken Alfredo","13.95","blackened chicken, mushrooms & a very creamy alfredo sauce",""],
        {h:"Sweets"},
        ["La Baguette's Chocolate Delight","6.95","à la mode",""],
        ["Salted Caramel Pretzel","5.95","chocolate or hot caramel sauce",""],
        ["Eli's New York Style Cheesecake","5.95","strawberry sauce",""]
      ]},
      {cat:"Draft Beer", note:"Happy hour every day 3–6: all drafts $2 off.", items:[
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
        ["Prairie Brewing Rotator","MKT","",""],["405 Brewing Rotator","MKT","",""],["Random Rotator","MKT","",""]
      ]},
      {cat:"Bottles & Wine", items:[
        {h:"Bottles & cans"},
        ["Miller Lite","4","",""],["Coors Lite","4","",""],["Dos Equis","5","",""],["COOP Schooner","6","",""],
        ["Fat Tire","5","",""],["Red Stripe","5","",""],["Negra Modelo","5","",""],["Dogfish Head SeaQuench","6","",""],
        ["Austin Pineapple","6","",""],["NUTRL Seltzer","6","",""],["Estrella Damm Daura","5","gluten free",""],
        {h:"White wine · glass / bottle"},
        ["Kendall Jackson Chardonnay","11 / 42","",""],["Riff Pinot Grigio","9.5 / 36","",""],
        ["Atlantique Sauvignon Blanc","8.5 / 33","",""],["Wente Riesling","9 / 34","",""],
        ["And Why Am I Mr. Pink Rosé","41","bottle",""],["Brut Opera Prima","4 / 17","",""],
        {h:"Red wine · glass / bottle"},
        ["Pullus Halozan Red Wine","9 / 34","",""],["Bodini Malbec","7 / 26","",""],["Pavette Pinot Noir","33","bottle",""],
        ["Colores Del Sol Malbec","30","bottle",""],["Ultraviolet Cab Sauvignon","8 / 31","",""],["Carnivor Zinfandel","7 / 27","",""],
        {h:"Canned (2 glasses) & house"},
        ["The Pinot Project Rosé","12","per can",""],["The Pinot Project Pinot Noir","12","per can",""],
        ["House Chardonnay (Angeline)","7","glass",""],["House Cabernet Sauvignon (Angeline)","7","glass",""]
      ]}
    ]
};
const DAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
/* Photo sizes, so the browser reserves the right space before each image loads */
const IMG={"img/bar-chalkboards.webp":[1800,1200],"img/bar-taps.webp":[1800,1200],"img/front-entrance.webp":[1800,1200],"img/sign-close.webp":[1600,1066],"img/sign-glow.webp":[1800,1200],"img/walkway-low.webp":[1800,1200]};

/* =========================== LOGIC =========================== */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const img=(src,cls="")=>{const [w,h]=IMG[src]||[4,3];return `<img src="${src}" width="${w}" height="${h}" alt="" loading="lazy" decoding="async"${cls?` class="${cls}"`:""}>`};
function fmt(h){const hh=((h%24)+24)%24, m=Math.round((hh%1)*60), H=Math.floor(hh);
  if(H===0&&m===0) return "midnight"; const ap=H<12?"am":"pm", h12=H%12||12; return h12+(m?":"+String(m).padStart(2,"0"):"")+ap;}
function chicagoNow(){const d=new Date(new Date().toLocaleString("en-US",{timeZone:"America/Chicago"}));return {day:d.getDay(),h:d.getHours()+d.getMinutes()/60};}
function status(){
  const {day,h}=chicagoNow(), hrs=LIB.hours, y=(day+6)%7;
  if(hrs[y][1]>24 && h<hrs[y][1]-24) return {open:true,text:"Open now, until "+fmt(hrs[y][1])};
  const [o,c]=hrs[day];
  if(h>=o && h<c) return {open:true,text:"Open now, until "+fmt(c)};
  if(h<o) return {open:false,text:"Closed, opens at "+fmt(o)};
  return {open:false,text:"Closed, opens tomorrow at "+fmt(hrs[(day+1)%7][0])};
}
function paintStatus(){
  const s=status();
  document.querySelectorAll("[data-status]").forEach(el=>{el.textContent=s.text;el.className="status "+(s.open?"is-open":"is-closed")});
}

/* ----- inline fillers (called right after their element) ----- */
function fillStatus(){paintStatus()}
function fillSpecials(){
  $("specials-list").innerHTML=LIB.specials.map(s=>`<article class="special">${img(s.img)}<div><h3>${esc(s.title)}</h3><p class="when">${esc(s.when)}</p><p>${esc(s.text)}</p></div></article>`).join("");
}
let activeTab=0;
function menuHTML(i){
  const cat=LIB.menu[i];
  return (cat.note?`<p class="m-note">${esc(cat.note)}</p>`:"")+`<div class="m-items">`+cat.items.map(it=>{
    if(it.h) return `<h3 class="m-sub">${esc(it.h)}</h3>`;
    const [n,p,d,t]=it, tags=(t||"").split(" ").filter(Boolean).map(x=>`<abbr class="m-tag" title="${x==="V"?"Vegetarian":"Gluten friendly"}">${x}</abbr>`).join("");
    return `<div class="m-item"><p class="m-row"><span class="m-name">${esc(n)}${tags}</span>${p?`<span class="m-lead" aria-hidden="true"></span><span class="m-price">${esc(p)}</span>`:""}</p>${d?`<p class="m-desc">${esc(d)}</p>`:""}</div>`;
  }).join("")+`</div>`;
}
function fillMenuTabs(){
  $("m-tabs").innerHTML=LIB.menu.map((c,i)=>`<button role="tab" id="tab-${i}" aria-controls="m-body" aria-selected="${i===0}" tabindex="${i===0?0:-1}">${esc(c.cat)}</button>`).join("");
}
function fillMenu(){ $("m-body").innerHTML=menuHTML(0); $("m-body").setAttribute("aria-labelledby","tab-0"); }
function showMenu(i,fromKey){
  const body=$("m-body"); activeTab=i;
  $("m-tabs").querySelectorAll("button").forEach((b,j)=>{b.setAttribute("aria-selected",String(j===i));b.tabIndex=j===i?0:-1});
  body.classList.remove("swap"); void body.offsetWidth;
  body.innerHTML=menuHTML(i); body.setAttribute("aria-labelledby","tab-"+i);
  if(!fromKey) body.classList.add("swap");
}
function fillHours(){
  const today=chicagoNow().day;
  $("hours").innerHTML=[1,2,3,4,5,6,0].map(i=>`<tr${i===today?' class="today"':""}><th scope="row">${DAYS[i]}</th><td>${fmt(LIB.hours[i][0])} – ${fmt(LIB.hours[i][1])}</td></tr>`).join("");
}
const ALT={"img/front-entrance.webp":"The Library's front door under the green awning, with patio tables beside it","img/sign-close.webp":"The Library Bar & Grill sign on the brick wall"};
function fillGallery(){ $("gallery").innerHTML=LIB.gallery.map(g=>img(g).replace('alt=""',`alt="${ALT[g]||""}"`)).join(""); }

/* ----- behaviour, once the page has parsed ----- */
document.addEventListener("DOMContentLoaded",()=>{
  const tabs=$("m-tabs");
  if(tabs){
    tabs.addEventListener("click",e=>{const b=e.target.closest("button"); if(b) showMenu([...tabs.children].indexOf(b))});
    tabs.addEventListener("keydown",e=>{
      const n=LIB.menu.length; let k=null;
      if(e.key==="ArrowRight"||e.key==="ArrowDown") k=(activeTab+1)%n;
      if(e.key==="ArrowLeft"||e.key==="ArrowUp") k=(activeTab-1+n)%n;
      if(k===null) return; e.preventDefault(); showMenu(k,true); $("tab-"+k).focus();
    });
  }
  const form=$("jobForm");
  if(form) form.addEventListener("submit",e=>{e.preventDefault(); $("jobMsg").hidden=false; $("jobMsg").focus();});
  setInterval(paintStatus,60000);
  requestAnimationFrame(()=>document.documentElement.classList.add("ready"));

  /* Scroll reveals: below-the-fold groups enter once, with short uneven stagger.
     Anything already on screen at load is left alone, so the first paint never moves. */
  if(!("IntersectionObserver" in window)) return;
  const steps=[0,70,130,180];
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -10% 0px"});
  const below=el=>el.getBoundingClientRect().top>innerHeight;
  document.querySelectorAll("[data-reveal]").forEach(g=>{let n=0;
    g.querySelectorAll(g.dataset.reveal).forEach(el=>{ if(!below(el)) return;
      el.classList.add(el.tagName==="IMG"?"reveal-img":"reveal"); el.style.setProperty("--d",(steps[n++]??180)+"ms"); io.observe(el);});});
  const bar=document.querySelector(".bar"), hero=document.querySelector(".hero, .page-head");
  if(bar&&hero) new IntersectionObserver(([e])=>bar.classList.toggle("scrolled",!e.isIntersecting),{rootMargin:"-80px 0px 0px 0px"}).observe(hero);
});
