(function () {
  var S = window.SITE, c = S.ceg, q = new URLSearchParams(location.search).get("szakma"), sk = (q && S.csomagok[q]) ? q : S.szakma, p = S.csomagok[sk], $ = function (i) { return document.getElementById(i); };
  var r = document.documentElement.style;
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
  document.title = c.nev + " – " + p.cim;
  $("h1").textContent = p.cim; $("h2").textContent = p.alcim;
  $("sz").innerHTML = p.szolgaltatasok.map(function (s) { return '<div class="card"><h3>' + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p></div>"; }).join("");
  $("el").innerHTML = S.elonyok.map(function (e) { return '<div class="card"><div class="ic">' + svg(e[0]) + "</div><h3>" + esc(e[1]) + "</h3></div>"; }).join("");
  var ART = ['<path d="M10 70L60 30l50 40M22 62v38h76V62M50 100V78h20v22"/>', '<path d="M8 72L50 38l42 34M70 52l22-18 22 18M18 64v36h64V64M78 60v40h28V60"/>', '<path d="M10 66L60 26l50 40M20 58v42h80V58M34 72h16v14H34zM70 72h16v14H70z"/>'];
  $("rf").innerHTML = p.referenciak.map(function (x, i) { return '<div class="ref" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:linear-gradient(135deg,var(--s),#1e3a5f)"><svg viewBox="0 0 120 110" width="96" height="88" fill="none" stroke="var(--k)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ART[i % ART.length] + '</svg><span style="color:#fff;font-weight:600;text-align:center;padding:0 8px">' + esc(x) + "</span></div>"; }).join("");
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
})();
