# Galerie portfolia odstraněna — 25. 11. 2026

Na žádost uživatele byla samostatná společná galerie odebrána z tohoto repozitáře a veřejného sestavení. DataDesk má vlastní přímé živé demo; ostatní projekty mají své repozitáře, návody a samostatná videa. Sestavení maže také případnou starší kopii `dist/portfolio`. Původní záznamy níže popisují historický stav před touto změnou.

Místní ověření: 46 Node a 9 Python testů, kontrola syntaxe, sestavení bez galerie a tři skutečné browser sady (pracovní průchod/export, CSV formáty, XLSX import a odmítnutí vzorců). Stav nového GitHub CI a Pages se ověřuje zvlášť v pracovním protokolu.

---

# VID-9: video v README — 16. 11. 2026

[Video DataDesku](VIDEO.md), 47.40 s, Full HD / 25 fps, české titulky v obrazu, viditelná myš a skutečné kliknutí, žádná audio stopa. Klikací náhled a přímý MP4 odkaz jsou na začátku README před návodem k instalaci. Video předvádí původní řádky, kontrolní poznámku a ověřený pětilistý XLSX.

Uživatel nyní výslovně povolil publikaci videí; dřívější odklad je nahrazený VID-9. Publikuje se pouze video, popisky, metadata a nahrávací skripty. Obchodní logika i původní veřejné portfolio zůstávají stejné. Přesný commit, vzdálené soubory a CI se ověřují po publikaci a zapisují do hlavního protokolu portfolia. Místní pracovní kopie obsahuje i další nezveřejňované soubory.

# Návod ke spuštění pro netechnické zájemce - 12. 11. 2026

Dokončený místní postup: ZIP → rozbalení → PowerShell → node scripts/serve.mjs → http://127.0.0.1:4173. Čistá kopie bez runtime balíčků a bez env odpověděla správnou stránkou. Znovu 46 Node + 9 Python testů. Historický první návrh videí byl později nahrazen jednotlivými soubory; aktuální stav 16. 11. je uvedený výše. Nová videa do dokumentační publikace z 12. 11. nepatřila.

# UI etapa UX-1/2 – 11. 11. 2026

Nové barevné spektrum bez dekorativních efektů, úvodní návod a stálé technické/použivatelské informace s odkazy na README. Výsledky ověření, publikované commity a zbývající práce jsou v hlavním Portfolio_PROGRESS.md. Starší etapa níže zůstává historická.

# Ukázky 11. 11. 2026 – DEMO-3/4/6

Přidaný průchod skutečný nález → původní řádky → poznámka → Excel. Štítek vstupu odráží CSV/XLSX. Galerie má tři hlavní případy, čtyři rozbalitelné technické projekty a 27,48s skutečný místní záznam CompanyAtlasu s osmi českými titulky. AI při nahrávání vypnutá. Lokální server má správné MIME, adresářové indexy a jednorozsahové HTTP Range pro posun videa.

Místně prošlo: 46 Node + 9 Python testů, XLSX, CSV/formáty, nový průchod a galerie (přehrání/seek/titulky/obrázky/kotvy/mobil/klávesnice). Veřejné nasazení této etapy a přesné CI se zaznamenávají samostatně v hlavním protokolu; starší audit níže zůstává historický.

# Aktuální stav 10. 11. 2026

DD-1 až DD-7 dokončené v dohodnutém portfoliovém rozsahu. Znovu prošlo 45 Node + 9 Python testů i oba browser průchody. Veřejné demo a galerie jsou na GitHub Pages; jejich dostupnost ověřuje zvláštní anonymní browser průchod. Současný popis: README.md; důkazy: docs/QA.md a hlavní protokol portfolia.

<details>
<summary>Historické kontrolní body (nejsou aktuální seznam úkolů)</summary>

## DD-1/2 – 10. 11. 2026

Hotovo: ruční oddělovač CSV (včetně svislé čáry), potvrzený výklad datumu s náhledem a profily, původní hodnoty i metadata v případu/otisku. Excel report má původní datum, použitý formát a normalizovaný den. Automatická volba nepřijímá nejednoznačná lomítka. Nové SQL analýzy: měsíční částky po měnách, otevřené nálezy podle obchodu/období a změny mezi dvěma ověřenými případy. Viz [analysis/ANALYTICS.md](../analysis/ANALYTICS.md).

Ověřeno 45 Node + 9 Python testy. Browser QA XLSX a nový CSV/formátový průchod prošly: volba svislé čáry, výklad 03/04/2026 jako 3. dubna, zachovaný originál, metadata v JSON, uložené profily, mobil a žádné JS chyby. SQL testy kontrolují měny, duplicity, chybné částky/datumy, pouhé přeuspořádání řádků, zánik nálezu, otisk a skutečný CLI export. Ostatní starší záznamy níže jsou historické.

# DD-3, DD-5, DD-6, DD-7 – XLSX a report

Hotovo místně: XLSX import ve workeru, výběr listu/hlavičky, omezení skutečné dekomprese, zachování formátovaných ID, odmítnutí vzorců a chybných buněk, Excel export s pěti listy a vzorci, opakovatelné CLI obnovení a fyzické řádky zdroje.

Ověření: 43 Node testů a 4 Python testy. Browser QA používá skutečný server s CSP: dva sešity, výběr listů a hlavičky 2, mapování, čistý výsledek, řádek zdroje 3, stažení Excel reportu, odmítnutí vzorce bez ztráty předchozího případu a mobilní šířka 390 px. SQL/JS metrika pokrytí se shodla; vzorec podílu se v nezávislém tabulkovém nástroji změnil po úpravě vstupu a vrátil po obnovení. Desktopový Excel nebyl spouštěn.

Benchmark XLSX, jeden místní běh Node 24.22.1: 20 000 řádků, komprimovaně 1 818 858 B, rozbaleně 7 337 642 B; kontrola archivu 157 ms, čtení 1 122 ms. Report pro 20 000 objednávek + 20 000 zásilek: 3 821 516 B, vytvoření 1 858 ms. Nejde o časový příslib pro jiné zařízení. Výstupní report může přesahovat vstupní limit 2 MB; není určen k opětovnému importu celého reportu jako exportu z firemního systému.

Zbývá: ruční nastavení datumových formátů/CSV oddělovače, další SQL analýzy a veřejná dostupnost dema. Automatické formáty zůstávají striktní, nejednoznačné hodnoty se neodhadují. CI je připravené; vzdálený úspěch dosud není doložený.


</details>
