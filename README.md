# Szakipari weboldal-sablon

Eladható, mobilbarát weboldal-sablon szakiknak (tetőfedő, festő, gipszkartonos, villanyszerelő, burkoló).
Demó: https://jericoaiglobal-stack.github.io/szakipari-sablon/ (szakmaváltás: `?szakma=festo` stb.)

Ár: eredeti ár 99 900 Ft, bevezető ár 60 000 Ft (Jerico Ai infinity, https://jericoaiinfinity.hu).

## Átírás a vevő adataira – csak a `config.js`
1. `ceg`: név, telefon, e-mail, szolgáltatási terület, cím, opcionális `logo` (kép URL), `kozossegiMedia` (facebook / instagram / youtube / tiktok / linkedin / x profil-linkek; üres mező = a gomb nem jelenik meg, a demóban a Jerico Ai infinity profiljai szerepelnek).
2. `szinek`: `sotet` (fő szín), `kiemelt` (gombok), `hatter`.
3. `szakma`: `tetofedo` | `festo` | `gipszkarton` | `villany` | `burkolo`.
4. A `csomagok` alatt az adott szakma szövegei (címsor, szolgáltatások, előnyök, vélemények, GYIK) szabadon írhatók.

## Részek
Fejléc mobilmenüvel, hívás és „Ajánlatot kérek” gomb, nyitókép, szolgáltatások, Miért mi? (4 ikon),
munkáink, vélemények, rólunk, szolgáltatási terület, GYIK, ajánlatkérő űrlap, lábléc, alul fix Hívás / Ajánlat sáv.

## Közzététel
Statikus oldal (index.html, config.js, app.js): GitHub Pages, Netlify vagy bármely tárhely. Az űrlap a demóban nem küld adatot; élesben űrlapszolgáltatáshoz kell kötni.

A demóban szereplő cég és adatok kitaláltak.

## Űrlap e-mailben (opcionális)
A `config.js`-ben `ceg.urlapMailto: true` esetén az ajánlatkérő űrlap a látogató levelezőprogramjában előre kitöltött e-mailt nyit a `ceg.email` címre. Alapértelmezés: `false` (demó, nem küld adatot).

## Színséma
A `config.js` végén a `szinsema` értékkel egy kész színsémát lehet választani (a presetek nevei ugyanott láthatók). Saját színekhez a `szinek` mezőt kell átírni.
A demóban a `?szin=<név>` paraméterrel élőben is kipróbálható, a `?szakma=` paraméterrel együtt is (pl. `?szakma=festo&szin=<név>`).
