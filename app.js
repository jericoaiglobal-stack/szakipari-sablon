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
