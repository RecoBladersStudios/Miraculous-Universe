(function(){
 const D=window.MIRACULOUS_DATA;
 const $=s=>document.querySelector(s);
 const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function card(c){return '<article class="character-card" data-detail="character:'+esc(c.id)+'"><div class="character-art">'+esc(c.emoji)+'</div><div class="character-info"><h3>'+esc(c.alias||c.name)+'</h3><p>'+esc(c.name)+'</p><span class="tag">'+esc(c.type)+'</span></div></article>'}
 function renderCharacters(filter="all"){const list=D.characters.filter(c=>filter==="all"||c.type===filter);$("#character-directory").innerHTML=list.map(card).join("")||'<div class="empty-state">No characters in this category yet.</div>';$("#stat-characters").textContent=D.characters.length}
 function renderKwamis(){ $("#kwami-directory").innerHTML=D.kwamis.slice(0,9).map(k=>'<article class="kwami-card" data-detail="kwami:'+esc(k.name)+'"><div class="kwami-emoji">'+esc(k.emoji)+'</div><h4>'+esc(k.name)+'</h4><p>'+esc(k.concept)+'</p></article>').join("");$("#stat-kwamis").textContent=D.kwamis.length}
 function renderJewels(){ $("#miraculous-directory").innerHTML=D.jewels.map(j=>'<article class="miraculous-card" data-detail="jewel:'+esc(j.name)+'"><div class="jewel">'+esc(j.emoji)+'</div><h3>'+esc(j.name)+'</h3><p>'+esc(j.concept)+' · '+esc(j.form)+'<br>Kwami: '+esc(j.kwami)+'<br>Power: '+esc(j.power)+'</p></article>').join("")}
 window.renderCharacters=renderCharacters;
 window.renderKwamis=renderKwamis;window.renderJewels=renderJewels;
 window.findMiraculousItem=function(q){const term=q.toLowerCase();return D.characters.find(x=>(x.name+" "+x.alias+" "+x.power+" "+x.tags.join(" ")).toLowerCase().includes(term))||D.k wamis?.find?.(()=>false)};
 window.showDetail=function(type,key){let item,html="";if(type==="character")item=D.characters.find(x=>x.id===key);if(type==="kwami")item=D.k wamis.find(x=>x.name===key);if(type==="jewel")item=D.jewels.find(x=>x.name===key);if(!item)return;
 const symbol=item.emoji||"✦";html='<div class="detail-symbol">'+esc(symbol)+'</div><div class="eyebrow">'+esc(type.toUpperCase())+' ARCHIVE</div><h2>'+esc(item.alias||item.name)+'</h2><p><b>'+esc(item.name||item.concept)+'</b></p><p>'+esc(item.desc)+'</p><div class="detail-meta">'+(item.tags||[item.concept,item.jewel,item.power,item.kwami].filter(Boolean)).map(t=>'<span>'+esc(t)+'</span>').join("")+'</div>';
 $("#detail-content").innerHTML=html;$("#detail-modal").classList.add("open");$("#detail-modal").setAttribute("aria-hidden","false")};
 document.addEventListener("click",e=>{const el=e.target.closest("[data-detail]");if(el){const [type,key]=el.dataset.detail.split(":");showDetail(type,key)}});
 renderCharacters();renderKwamis();renderJewels();
})();