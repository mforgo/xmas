# 🎄 Noel List

Veselý vánoční seznam přání, který funguje v mobilu i na počítači. Obsahuje vtipný kvíz pro celou rodinu a žebříček dárků seřazený podle toho, co ti nejvíc pomůže. Každý dárek má odkaz, kde ho najít.

Žádné build nástroje, žádné závislosti, žádný framework. Jen HTML, CSS a čistý JavaScript.

## Co tu je

- **Seznam přání** — nejžádanější věci nahoře, srdíčka, filtry podle kategorií a odkaz „Najít →" u každého dárku.
- **Kvíz pro rodinu** — pár vtipných otázek (včetně rozpočtu) s confetti po výsledku.
- **Chytré vyhodnocení** — každý dárek dostane skóre podle tvých odpovědí, oblíbenosti a rozpočtu. Výsledek ukáže číslo jedna plus užší žebříček s vysvětlením.
- **Vánoční atmosféra** — sníh, odpočet do Vánoc, zlatá/červená/zelená, tlačítko na sdílení.
- **Responsivní a přístupné** — mobilní layout, ovládání z klávesnice a respektování `prefers-reduced-motion`.

## Spuštění lokálně

Otevři `index.html` v prohlížeči, nebo spusť:

```bash
cd christmas-wishlist
python3 -m http.server 8000
```

Pak otevři http://localhost:8000.

## Jak si to upravit

Většinu věcí najdeš v souboru **`data.js`**:

- `GIFTS` — názvy, emoji, kategorie, cena, poznámka a priorita.
  - `priority: 1–5` řídí počet srdíček a pořadí v seznamu.
  - `traits` jsou skóre `0–3` pro: `cozy`, `tech`, `creative`, `playful`, `selfcare`, `foodie`. Čím vyšší číslo, tím víc dárek sedí dané náladě.
  - `url` je odkaz na tlačítku „Najít →". Výchozí hodnoty hledají v Google Shopping, můžeš ale vložit přesný odkaz na produkt.
  - `benefit` je věta „co ti to přinese" — zobrazuje se na kartě i ve výsledku.
- `QUIZ` — otázky a odpovědi. Každá odpověď může přidat `traits` (např. `{ playful: 3 }`) nebo nastavit `budget` (`low`, `mid`, `high`, `any`). Poslední otázka musí zůstat rozpočtová.
- `TRAITS` / `BUDGET_LABELS` — české popisky použité ve výsledcích.

Když změníš `category` u dárku, filtr se aktualizuje sám. Barvy a fonty jsou nahoře v `styles.css` v `:root`.

## 🚀 Živý web

**https://mforgo.github.io/xmas/**

Nasazení je automatické: `.github/workflows/static.yml` publikuje kořen repozitáře na GitHub Pages při každém pushe na `master`. Soubor `.nojekyll` zajišťuje, že se vše soubory servírují bez úprav.

Když chceš něco změnit, uprav `data.js` (případně HTML/CSS) a pak:

```bash
git add .
git commit -m "Upravit seznam přání"
git push origin master
```

Nová verze je live zhruba za minutu. Průběh uvidíš v záložce **Actions**.

## Sdílení výsledku

Tlačítko **Sdílet výsledek** použije sdílecí panel na mobilu, na počítači zkopíruje výsledek do schránky.
