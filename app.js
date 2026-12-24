(function () {
  var S = window.SITE, c = S.ceg, q = new URLSearchParams(location.search).get("szakma"), sk = (q && S.csomagok[q]) ? q : S.szakma, p = S.csomagok[sk], $ = function (i) { return document.getElementById(i); };
  /* Szakmánkénti demó-cégnév és fejlécfotó: csomag.cegNev, csomag.heroKep (más szakmánál a tetős fotó nem jelenik meg) */
  if (p.cegNev) c = Object.assign({}, c, { nev: p.cegNev });
  (function () { var h = document.querySelector(".hero"); if (!h) return; if (p.heroKep) h.style.backgroundImage = "url(\"" + p.heroKep + "\")"; else if (sk !== S.szakma) h.style.backgroundImage = "linear-gradient(135deg,var(--s),#1e3a5f)"; })();
  (function () { var im = document.querySelector("#rolunk img"); if (im && p.rolunkKep) { im.src = p.rolunkKep; if (p.rolunkAlt) im.alt = p.rolunkAlt; } })();
  var r = document.documentElement.style;
  var qs = new URLSearchParams(location.search).get("szin"); if (qs && S.szinsemak && S.szinsemak[qs]) S.szinek = S.szinsemak[qs];
  r.setProperty("--s", S.szinek.sotet); r.setProperty("--k", S.szinek.kiemelt); r.setProperty("--h", S.szinek.hatter);
  function esc(t) { return String(t).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
  var IC = { csapat: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8a7 7 0 0 1 14 0"/>', felmeres: '<path d="M9 4h6v3H9zM6 6h12v15H6zM9 12l2 2 4-4"/>', ar: '<path d="M3 12l9-9h8v8l-9 9zM16 8h.01"/>', gyors: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>' };
  function svg(k) { return IC[k] ? '<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[k] + '</svg>' : esc(k); }
  var parts = c.nev.split(" "), logo = esc(parts[0]) + " <b>" + esc(parts.slice(1).join(" ")) + "</b>";
  if (c.logo) logo = '<img src="' + esc(c.logo) + '" alt="' + esc(c.nev) + '" style="height:36px;width:auto;display:block">';
  (function () { var ld = document.createElement("script"); ld.type = "application/ld+json";
    var o = { "@context": "https://schema.org", "@type": "HomeAndConstructionBusiness", name: c.nev, description: p.alcim, telephone: c.telefon, email: c.email, address: c.cim, areaServed: c.terulet, url: location.origin + location.pathname };
    var sm = Object.values(c.kozossegiMedia || {}).filter(function (u) { return /^https:\/\//.test(u || ""); });
    if (sm.length) o.sameAs = sm;
    if (c.logo) o.logo = c.logo; ld.textContent = JSON.stringify(o).replace(/</g, "\u003c"); document.head.appendChild(ld); })();
  $("logo").innerHTML = logo; $("logo2").innerHTML = logo;
  document.title = c.nev + " – " + p.cim + " | Szakipari weboldal demó";
  $("h1").textContent = p.cim; $("h2").textContent = p.alcim;
  $("sz").innerHTML = p.szolgaltatasok.map(function (s) { return '<div class="card"><h3>' + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p></div>"; }).join("");
  $("el").innerHTML = S.elonyok.map(function (e) { return '<div class="card"><div class="ic">' + svg(e[0]) + "</div><h3>" + esc(e[1]) + "</h3></div>"; }).join("");
  var ART = ['<path d="M10 70L60 30l50 40M22 62v38h76V62M50 100V78h20v22"/>', '<path d="M8 72L50 38l42 34M70 52l22-18 22 18M18 64v36h64V64M78 60v40h28V60"/>', '<path d="M10 66L60 26l50 40M20 58v42h80V58M34 72h16v14H34zM70 72h16v14H70z"/>'];
  $("rf").innerHTML = p.referenciak.map(function (x, i) { var K = (p.referenciaKepek || [])[i]; if (K && /^[\w.\/:-]+$/.test(K)) return '<div class="ref" style="position:relative;overflow:hidden;background:#0f2340"><img src="' + esc(K) + '" alt="' + esc(x) + '" loading="lazy" decoding="async" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><span style="position:absolute;left:0;right:0;bottom:0;padding:24px 10px 10px;color:#fff;font-weight:600;background:linear-gradient(transparent,rgba(0,0,0,.75))">' + esc(x) + '</span></div>'; return '<div class="ref" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:linear-gradient(135deg,var(--s),#1e3a5f)"><svg viewBox="0 0 120 110" width="96" height="88" fill="none" stroke="var(--k)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ART[i % ART.length] + '</svg><span style="color:#fff;font-weight:600;text-align:center;padding:0 8px">' + esc(x) + "</span></div>"; }).join("");
  $("vl").innerHTML = S.velemenyek.map(function (v) { return '<div class="card">★★★★★<p>„' + esc(v[1]) + '”</p><b>' + esc(v[0]) + "</b></div>"; }).join("");
  $("rol").textContent = c.nev + " – tapasztalt szakemberek, megbízható anyagokkal és írásos garanciával dolgozunk.";
  $("tr").textContent = c.terulet + ".";
  if ($("gy")) $("gy").innerHTML = (p.gyik || []).map(function (q) { return "<details><summary>" + esc(q[0]) + "</summary><p>" + esc(q[1]) + "</p></details>"; }).join("");
  $("sel").innerHTML = '<option value="">Milyen munkáról van szó?</option>' + p.szolgaltatasok.map(function (s) { return "<option>" + esc(s[0]) + "</option>"; }).join("");
  $("ft").textContent = p.alcim;
  $("fe").innerHTML = esc(c.telefon) + "<br>" + esc(c.email) + "<br>" + esc(c.cim);
  $("ev").textContent = new Date().getFullYear();
  var tel = "tel:" + c.telefon.replace(/\s/g, "");
  document.querySelectorAll(".tel").forEach(function (a) { a.href = tel; });
  $("mb").onclick = function () { $("nav").classList.toggle("open"); };
  document.querySelectorAll("#nav a").forEach(function (a) { a.onclick = function () { $("nav").classList.remove("open"); }; });
  var NV = { tetofedo: "Tetőfedő", festo: "Festő", gipszkarton: "Gipszkartonos", villany: "Villanyszerelő", burkolo: "Burkoló" };
  var ds = document.createElement("select"); ds.setAttribute("aria-label", "Demó: szakma váltása");
  ds.style.cssText = "position:fixed;top:72px;right:8px;z-index:60;padding:6px 8px;border-radius:8px;border:2px solid var(--k);background:#fff;font:600 13px system-ui;box-shadow:0 2px 8px rgba(0,0,0,.2)";
  ds.innerHTML = Object.keys(S.csomagok).map(function (k) { return '<option value="' + esc(k) + '"' + (k === sk ? " selected" : "") + ">Demó: " + esc(NV[k] || k) + "</option>"; }).join("");
  ds.onchange = function () { location.search = "?szakma=" + encodeURIComponent(ds.value); };
  document.body.appendChild(ds);
  (function () { var f = document.querySelector("#kapcs form"); if (!f || !c.urlapMailto || !c.email) return;
    f.addEventListener("submit", function (e) { e.preventDefault(); e.stopImmediatePropagation();
      var t = Array.prototype.map.call(f.querySelectorAll("input,textarea,select"), function (x) { if (x.type === "checkbox" || x.type === "submit" || !x.value) return ""; return (x.name || x.id || "mezo") + ": " + x.value; }).filter(Boolean).join("\n");
      location.href = "mailto:" + encodeURIComponent(c.email) + "?subject=" + encodeURIComponent("Ajánlatkérés – " + c.nev) + "&body=" + encodeURIComponent(t);
      f.innerHTML = "<p><b>Köszönjük!</b> Megnyílt a levelezője, küldje el az üzenetet.</p>"; }, true);
    f.removeAttribute("onsubmit"); f.onsubmit = null; })();
})();
/* Előtte–utána csúszka (saját SVG; kép cserélhető: SITE.elotteUtana = [{elotte:"url", utana:"url", cim:"..."}]) */
(function () {
  var rf = document.getElementById("rf"); if (!rf) return;
  var S = window.SITE || {}, q2 = new URLSearchParams(location.search).get("szakma"), sk2 = (q2 && S.csomagok && S.csomagok[q2]) ? q2 : S.szakma, p2 = (S.csomagok || {})[sk2] || {};
  var list = p2.elotteUtana || (sk2 === S.szakma ? (S.elotteUtana || [{ cim: "Tetőfelújítás – előtte / utána" }]) : null); if (!list || !list.length) return;
  var OLD = '<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><rect width="400" height="240" fill="#8a8f98"/><polygon points="40,140 200,40 360,140" fill="#5b4a3a"/><path d="M90 110l30 10M180 70l25 25M260 90l20 30M300 115l-25 5" stroke="#2d241b" stroke-width="5"/><rect x="70" y="140" width="260" height="100" fill="#b7aa96"/><rect x="180" y="180" width="40" height="60" fill="#6b5b48"/></svg>';
  var NEW = '<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><rect width="400" height="240" fill="#9fd3f5"/><polygon points="40,140 200,40 360,140" fill="#b3412b"/><path d="M80 115h240M120 90h160M160 65h80" stroke="#8c2f1d" stroke-width="3"/><rect x="70" y="140" width="260" height="100" fill="#f1ebe0"/><rect x="180" y="180" width="40" height="60" fill="#0f2742"/></svg>';
  var sec = document.createElement("div"); sec.className = "ba-wrap";
  sec.innerHTML = "<style>.ba-wrap{display:grid;gap:16px;margin:24px 0}.ba{position:relative;aspect-ratio:5/3;border-radius:16px;overflow:hidden;touch-action:pan-y;user-select:none}.ba>div{position:absolute;inset:0}.ba img{width:100%;height:100%;object-fit:cover}.ba .u{clip-path:inset(0 0 0 50%)}.ba .h{position:absolute;top:0;bottom:0;left:50%;width:4px;background:#fff;transform:translateX(-2px)}.ba .h:after{content:'\u2194';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:40px;height:40px;border-radius:50%;background:var(--k,#f97316);color:#fff;display:grid;place-items:center;font-weight:700}.ba .t{position:absolute;top:10px;padding:4px 10px;border-radius:99px;background:rgba(0,0,0,.6);color:#fff;font-size:13px}.ba input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0}</style>" +
    list.map(function (x) {
      var a = x.elotte ? '<img src="' + x.elotte + '" alt="Előtte" loading="lazy" decoding="async">' : OLD, b = x.utana ? '<img src="' + x.utana + '" alt="Utána" loading="lazy" decoding="async">' : NEW;
      return '<div><div class="ba"><div>' + a + '</div><div class="u">' + b + '</div><div class="h"></div><span class="t" style="left:10px">Előtte</span><span class="t" style="right:10px">Utána</span><input type="range" min="0" max="100" value="50" aria-label="Előtte–utána összehasonlítás"></div><p style="text-align:center;font-weight:600;margin:8px 0 0">' + (x.cim || "") + "</p></div>";
    }).join("");
  rf.parentNode.insertBefore(sec, rf.nextSibling);
  Array.prototype.forEach.call(sec.querySelectorAll(".ba"), function (b) {
    var r = b.querySelector("input"), u = b.querySelector(".u"), h = b.querySelector(".h");
    r.addEventListener("input", function () { u.style.clipPath = "inset(0 0 0 " + r.value + "%)"; h.style.left = r.value + "%"; });
  });
})();

/* Videós fejléc: csomag.heroVideo (pl. "video/hero.mp4"); üresen hagyva az állókép marad. Csak akkor látszik, ha ténylegesen lejátszódik. */
(function () {
  var S = window.SITE || {}, C = S.csomagok || {}, q = new URLSearchParams(location.search).get("szakma"),
    p = C[(q && C[q]) ? q : S.szakma] || {}, v = p.heroVideo, h = document.querySelector(".hero");
  if (!h || !v || !/^[\w.\/:-]+$/.test(v)) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var el = document.createElement("video");
  el.className = "hero-video"; el.muted = true; el.defaultMuted = true; el.loop = true; el.autoplay = true; el.playsInline = true;
  el.setAttribute("muted", ""); el.setAttribute("playsinline", ""); el.setAttribute("aria-hidden", "true"); el.setAttribute("preload", "auto");
  el.addEventListener("playing", function () { el.classList.add("on"); });
  el.src = v;
  h.insertBefore(el, h.firstChild);
  var pr = el.play && el.play(); if (pr && pr.catch) pr.catch(function () {});
})();

/* Chatbot + hívás/WhatsApp gombok + Google térkép + referencia-album (lightbox) */
(function(){
 var S=window.SITE||{},c=S.ceg||{},q=new URLSearchParams(location.search).get("szakma"),sk=(q&&S.csomagok&&S.csomagok[q])?q:S.szakma,p=(S.csomagok||{})[sk]||{};
 if(p.cegNev)c=Object.assign({},c,{nev:p.cegNev});
 var digits=(c.telefon||"").replace(/\D/g,""), tel="tel:+"+digits;
 var wa="https://wa.me/"+digits+"?text="+encodeURIComponent("Szia! Ajánlatot szeretnék kérni. ("+(c.nev||"")+" weboldaláról írok.)");
 function esc(t){return String(t).replace(/[&<>"']/g,function(m){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]})}
 var st=document.createElement("style");st.textContent=
 ".fab-stack{position:fixed;right:14px;bottom:84px;z-index:70;display:flex;flex-direction:column;gap:10px}"+
 ".fab{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;color:#fff;text-decoration:none;border:0;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.28);font-size:24px}"+
 ".fab.call{background:var(--s,#0f2340)}.fab.wa{background:#25d366}.fab.chat{background:var(--k,#f28c1b)}"+
 "@media(min-width:900px){.fab-stack{bottom:20px}}"+
 ".chat-panel{position:fixed;right:14px;bottom:250px;z-index:71;width:min(360px,calc(100vw - 28px));max-height:min(520px,70vh);display:none;flex-direction:column;background:#fff;border-radius:18px;box-shadow:0 18px 50px rgba(0,0,0,.3);overflow:hidden}"+
 ".chat-panel.open{display:flex}.chat-head{background:var(--s,#0f2340);color:#fff;padding:14px 16px;font-weight:700}.chat-head small{display:block;font-weight:400;opacity:.85}"+
 ".chat-log{padding:14px;overflow:auto;display:flex;flex-direction:column;gap:8px;background:#f5f7fa;min-height:180px}"+
 ".msg{max-width:88%;padding:10px 12px;border-radius:14px;line-height:1.4}.msg.bot{background:#fff;align-self:flex-start}.msg.me{background:var(--k,#f28c1b);color:#fff;align-self:flex-end}"+
 ".chat-quick{display:flex;flex-wrap:wrap;gap:6px;padding:10px 12px}.chat-quick button{border:1px solid #c9d1dc;background:#fff;border-radius:99px;padding:7px 10px;cursor:pointer}"+
 ".chat-form{display:flex;gap:8px;padding:12px;border-top:1px solid #e5e9f0}.chat-form input{flex:1}.chat-form button{background:var(--k,#f28c1b);color:#fff;border:0;border-radius:10px;padding:0 16px;font-weight:700;cursor:pointer}"+
 ".map-wrap{margin-top:16px;border-radius:16px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,.12)}.map-wrap iframe{width:100%;height:340px;border:0;display:block}"+
 "#rf .ref{cursor:zoom-in}#rf .ref:focus-visible{outline:3px solid var(--k,#f28c1b);outline-offset:3px}"+
 ".album-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 14px}.album-bar button{background:var(--s,#0f2340);color:#fff;border:0;border-radius:10px;padding:11px 16px;font-weight:700;cursor:pointer}"+
 ".lightbox{position:fixed;inset:0;z-index:90;background:rgba(5,12,24,.94);display:none;place-items:center;padding:18px}.lightbox.open{display:grid}"+
 ".lightbox figure{margin:0;max-width:min(1000px,100%);text-align:center;color:#fff}.lightbox img{max-width:100%;max-height:76vh;border-radius:14px;object-fit:contain}"+
 ".lb-btn{position:absolute;top:50%;transform:translateY(-50%);width:48px;height:48px;border-radius:50%;border:0;background:#fff;font-size:24px;cursor:pointer}.lb-prev{left:14px}.lb-next{right:14px}.lb-close{top:16px;right:16px;transform:none}";
 document.head.appendChild(st);
 var tt=document.getElementById("totop"); if(tt){tt.style.right="auto";tt.style.left="16px"}
 /* Google térkép a szolgáltatási területhez */
 var ter=document.getElementById("ter");
 if(ter&&ter.querySelector(".map-wrap iframe")){var _f=ter.querySelector(".map-wrap iframe");_f.src="https://maps.google.com/maps?q="+encodeURIComponent(c.cim||c.terulet||"Kecskemét")+"&z=11&output=embed";_f.title="Google térkép – "+(c.cim||"")}else if(ter){
   var hely=c.cim||c.terulet||"Kecskemét";
   var mw=document.createElement("div");mw.className="map-wrap";
   mw.innerHTML='<iframe title="Google térkép – '+esc(hely)+'" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q='+encodeURIComponent(hely)+'&z=11&output=embed"></iframe>';
   ter.appendChild(mw);
   var mp=document.createElement("p");mp.innerHTML='<a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(hely)+'">Útvonaltervezés Google Térképen</a>';
   ter.appendChild(mp);
 }
 /* Referencia-album: képek gyűjtése + lightbox */
 var kepek=[];
 (p.referenciaKepek||[]).forEach(function(src,i){kepek.push({src:src,cim:(p.referenciak||[])[i]||"Referencia munka"})});
 var eu=p.elotteUtana||(sk===S.szakma?(S.elotteUtana||[]):[]);
 eu.forEach(function(x){if(x.elotte)kepek.push({src:x.elotte,cim:(x.cim||"Referencia")+" – előtte"});if(x.utana)kepek.push({src:x.utana,cim:(x.cim||"Referencia")+" – utána"})});
 var lb=document.createElement("div");lb.className="lightbox";lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");lb.setAttribute("aria-label","Referencia album");
 lb.innerHTML='<button class="lb-btn lb-close" aria-label="Bezárás">×</button><button class="lb-btn lb-prev" aria-label="Előző kép">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-btn lb-next" aria-label="Következő kép">›</button>';
 document.body.appendChild(lb);
 var idx=0,img=lb.querySelector("img"),cap=lb.querySelector("figcaption");
 function show(i){if(!kepek.length)return;idx=(i+kepek.length)%kepek.length;img.src=kepek[idx].src;img.alt=kepek[idx].cim;cap.textContent=kepek[idx].cim+" ("+(idx+1)+"/"+kepek.length+")";lb.classList.add("open")}
 function hide(){lb.classList.remove("open");img.removeAttribute("src")}
 lb.querySelector(".lb-close").onclick=hide;
 lb.querySelector(".lb-prev").onclick=function(){show(idx-1)};
 lb.querySelector(".lb-next").onclick=function(){show(idx+1)};
 lb.addEventListener("click",function(e){if(e.target===lb)hide()});
 document.addEventListener("keydown",function(e){if(!lb.classList.contains("open"))return;if(e.key==="Escape")hide();if(e.key==="ArrowLeft")show(idx-1);if(e.key==="ArrowRight")show(idx+1)});
 var rf=document.getElementById("rf");
 if(rf&&kepek.length){
   var bar=document.createElement("div");bar.className="album-bar";
   bar.innerHTML='<button type="button">📷 Referencia-album megnyitása ('+kepek.length+' kép)</button><span>Kattints egy képre a nagyításhoz, nyilakkal lapozhatsz.</span>';
   rf.parentNode.insertBefore(bar,rf);
   bar.querySelector("button").onclick=function(){show(0)};
   Array.prototype.forEach.call(rf.querySelectorAll(".ref"),function(el,i){el.tabIndex=0;el.setAttribute("role","button");el.setAttribute("aria-label","Referencia kép nagyítása: "+((p.referenciak||[])[i]||""));el.addEventListener("click",function(){show(i)});el.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();show(i)}})});
 }
 /* Chatbot */
 var panel=document.createElement("div");panel.className="chat-panel";panel.setAttribute("aria-label","Chatbot");
 panel.innerHTML='<div class="chat-head">💬 ' + esc(c.nev||"Chatbot") + ' asszisztens<small>Demó chatbot – nem küld adatot, azonnal válaszol a gyakori kérdésekre.</small></div>'+
 '<div class="chat-log" aria-live="polite"></div><div class="chat-quick"></div>'+
 '<form class="chat-form"><input aria-label="Üzenet a chatbotnak" placeholder="Írd ide a kérdésed…" autocomplete="off"><button>Küldés</button></form>';
 document.body.appendChild(panel);
 var log=panel.querySelector(".chat-log"),quick=panel.querySelector(".chat-quick"),form=panel.querySelector(".chat-form"),input=form.querySelector("input");
 function add(txt,who){var d=document.createElement("div");d.className="msg "+who;d.innerHTML=txt;log.appendChild(d);log.scrollTop=log.scrollHeight}
 function valasz(q){
   q=q.toLowerCase();
   var szolg=(p.szolgaltatasok||[]).map(function(s){return s[0]}).join(", ");
   if(/ár|mennyibe|költség|díj/.test(q))return "Pontos árat ingyenes helyszíni felmérés után, fix áras ajánlatban adunk. Hívj minket: <a href='"+tel+"'>"+esc(c.telefon)+"</a>, vagy kérj ajánlatot az űrlapon.";
   if(/felmérés|kiszáll/.test(q))return "A helyszíni felmérés és az árajánlat ingyenes, kötelezettség nélkül. Időpontért hívj: <a href='"+tel+"'>"+esc(c.telefon)+"</a>.";
   if(/terület|hol|kecskemét|kiszállás/.test(q))return "Szolgáltatási területünk: "+esc(c.terulet||"")+". A térképet a Szolgáltatási terület résznél találod.";
   if(/garancia/.test(q))return "A kivitelezésre írásos garanciát adunk.";
   if(/szolgáltat|mit vállal|munka/.test(q))return "Szolgáltatásaink: "+esc(szolg)+".";
   if(/referencia|kép|album|munká/.test(q))return "Nézd meg a Munkáink részt: <a href='#munkak'>referencia-album előtte–utána képekkel</a>.";
   if(/közösségi|facebook|instagram|youtube|tiktok|linkedin|threads|pinterest|követ/.test(q)){var sm=c.kozossegiMedia||{},nevek={facebook:"Facebook",instagram:"Instagram",youtube:"YouTube",tiktok:"TikTok",linkedin:"LinkedIn",x:"X",threads:"Threads",pinterest:"Pinterest"},linkek=Object.keys(nevek).filter(function(k){return /^https:\/\//.test(sm[k]||"")}).map(function(k){return "<a target='_blank' rel='noopener' href='"+esc(sm[k])+"'>"+nevek[k]+"</a>"});return linkek.length?"Kövess minket: "+linkek.join(" · ")+".":"Közösségi profiljaink hamarosan elérhetők."}
   if(/whatsapp/.test(q))return "Írj WhatsAppon: <a target='_blank' rel='noopener' href='"+wa+"'>WhatsApp megnyitása</a>.";
   if(/telefon|hív|kapcsolat|elérhet/.test(q))return "Telefon: <a href='"+tel+"'>"+esc(c.telefon)+"</a><br>E-mail: "+esc(c.email||"")+"<br>Cím: "+esc(c.cim||"");
   if(/ajánlat|időpont|jelentkez/.test(q))return "Ajánlatkéréshez töltsd ki az <a href='#kapcs'>űrlapot</a>, vagy hívj minket: <a href='"+tel+"'>"+esc(c.telefon)+"</a>.";
   if(/sürgős|beázás|azonnal/.test(q))return "Sürgős esetben hívj azonnal: <a href='"+tel+"'>"+esc(c.telefon)+"</a>.";
   var gy=(p.gyik||[]).filter(function(x){return q.split(/\s+/).some(function(w){return w.length>3&&(x[0]+" "+x[1]).toLowerCase().indexOf(w)>-1})})[0];
   if(gy)return esc(gy[1]);
   return "Ebben a demóban erre nem tudok biztos választ adni. Hívj minket: <a href='"+tel+"'>"+esc(c.telefon)+"</a>, írj WhatsAppon, vagy kérj ajánlatot az űrlapon – éles oldalon a chatbot a vállalkozás adataira tanítható.";
 }
 function kerdez(q){add(esc(q),"me");setTimeout(function(){add(valasz(q),"bot")},250)}
 ["Mennyibe kerül?","Ingyenes a felmérés?","Hol dolgoztok?","Van garancia?","Referenciák"].forEach(function(t){
   var b=document.createElement("button");b.type="button";b.textContent=t;b.onclick=function(){kerdez(t)};quick.appendChild(b);
 });
 form.addEventListener("submit",function(e){e.preventDefault();var v=input.value.trim();if(!v)return;input.value="";kerdez(v)});
 var greeted=false;
 var stack=document.createElement("div");stack.className="fab-stack";
 stack.innerHTML='<a class="fab call" href="'+tel+'" aria-label="Hívás: '+esc(c.telefon)+'">📞</a>'+
 '<a class="fab wa" target="_blank" rel="noopener" href="'+wa+'" aria-label="WhatsApp üzenet">💬</a>'+
 '<button class="fab chat" type="button" aria-label="Chatbot megnyitása" aria-expanded="false">🤖</button>';
 document.body.appendChild(stack);
 var chatBtn=stack.querySelector(".chat");
 chatBtn.onclick=function(){var open=panel.classList.toggle("open");chatBtn.setAttribute("aria-expanded",open);if(open&&!greeted){greeted=true;add("Szia! 👋 Miben segíthetek? Kérdezz árról, felmérésről, területről vagy garanciáról.","bot")}if(open)input.focus()};
})();

/* Közösségi média gombok: config.js -> ceg.kozossegiMedia (üres mező = gomb nem jelenik meg) */
(function () {
  var S = window.SITE || {}, c = S.ceg || {}, sm = c.kozossegiMedia || {};
  var PLATFORMS = [
    ["facebook", "Facebook", '<path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5z"/>'],
    ["instagram", "Instagram", '<path d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 4 4 2.4 7.1 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 3.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/>'],
    ["youtube", "YouTube", '<path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.6A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.6 8.9.6 8.9.6s7 0 8.9-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.5 12 31 31 0 0 0 23 7.2zM9.8 15.5v-7l6 3.5-6 3.5z"/>'],
    ["tiktok", "TikTok", '<path d="M16.6 3c.4 2 1.8 3.4 3.9 3.6v3c-1.5 0-2.9-.5-3.9-1.3v6.2c0 3.4-2.4 5.5-5.4 5.5A5.3 5.3 0 0 1 6 14.7c0-3 2.4-5.3 5.6-5.1v3.1c-1.4-.3-2.6.7-2.6 2 0 1.2.9 2.1 2.1 2.1 1.3 0 2.4-1 2.4-2.7V3h3.1z"/>'],
    ["linkedin", "LinkedIn", '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm6 0h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21H9V9z"/>'],
    ["x", "X", '<path d="M17.7 3H21l-7.3 8.3L22.2 21h-6.7l-5.2-6.3L4.3 21H1l7.8-8.9L1.5 3h6.9l4.7 5.7L17.7 3zm-1.2 16h1.9L7.1 4.9H5.1L16.5 19z"/>'],
    ["threads", "Threads", '<text x="12" y="17" text-anchor="middle" font-size="15" font-weight="700" font-family="Arial,sans-serif">@</text>'],
    ["pinterest", "Pinterest", '<text x="12" y="18" text-anchor="middle" font-size="16" font-weight="700" font-family="Georgia,serif">P</text>']
  ];
  function esc(t) { return String(t).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
  var active = PLATFORMS.filter(function (pl) { return /^https:\/\/[^\s"'<>]+$/.test(sm[pl[0]] || ""); });
  var html = active.map(function (pl) {
    return '<a class="social-btn" data-social-link="' + pl[0] + '" href="' + esc(sm[pl[0]]) + '" target="_blank" rel="noopener" aria-label="' + pl[1] + ' (új ablakban nyílik)"><svg viewBox="0 0 24 24" aria-hidden="true">' + pl[2] + "</svg></a>";
  }).join("");
  document.querySelectorAll("[data-social]").forEach(function (bar) {
    var cim = bar.querySelector(".social-cim");
    bar.innerHTML = (cim ? '<span class="social-cim">Kövess minket:</span>' : "") + html;
    bar.style.display = active.length ? "" : "none";
  });
})();
