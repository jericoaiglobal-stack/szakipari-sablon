(function () {
  var S = window.SITE, c = S.ceg, p = S.csomagok[S.szakma], $ = function (i) { return document.getElementById(i); };
  var r = document.documentElement.style;
  r.setProperty("--s", S.szinek.sotet); r.setProperty("--k", S.szinek.kiemelt); r.setProperty("--h", S.szinek.hatter);
  function esc(t) { return String(t).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
  var parts = c.nev.split(" "), logo = esc(parts[0]) + " <b>" + esc(parts.slice(1).join(" ")) + "</b>";
  $("logo").innerHTML = logo; $("logo2").innerHTML = logo;
  document.title = c.nev + " – " + p.cim;
  $("h1").textContent = p.cim; $("h2").textContent = p.alcim;
  $("sz").innerHTML = p.szolgaltatasok.map(function (s) { return '<div class="card"><h3>' + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p></div>"; }).join("");
  $("el").innerHTML = S.elonyok.map(function (e) { return '<div class="card"><div class="ic">' + e[0] + "</div><h3>" + esc(e[1]) + "</h3></div>"; }).join("");
  $("rf").innerHTML = p.referenciak.map(function (x) { return '<div class="ref">' + esc(x) + "</div>"; }).join("");
  $("vl").innerHTML = S.velemenyek.map(function (v) { return '<div class="card">★★★★★<p>„' + esc(v[1]) + '”</p><b>' + esc(v[0]) + "</b></div>"; }).join("");
  $("rol").textContent = c.nev + " – tapasztalt szakemberek, megbízható anyagokkal és írásos garanciával dolgozunk.";
  $("tr").textContent = c.terulet + ".";
  $("sel").innerHTML = '<option value="">Milyen munkáról van szó?</option>' + p.szolgaltatasok.map(function (s) { return "<option>" + esc(s[0]) + "</option>"; }).join("");
  $("ft").textContent = p.alcim;
  $("fe").innerHTML = esc(c.telefon) + "<br>" + esc(c.email) + "<br>" + esc(c.cim);
  $("ev").textContent = new Date().getFullYear();
  var tel = "tel:" + c.telefon.replace(/\s/g, "");
  document.querySelectorAll(".tel").forEach(function (a) { a.href = tel; });
  $("mb").onclick = function () { $("nav").classList.toggle("open"); };
  document.querySelectorAll("#nav a").forEach(function (a) { a.onclick = function () { $("nav").classList.remove("open"); }; });
})();
