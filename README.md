# 🎄 Noel List

Veselý vánoční seznam přání, který funguje v mobilu i na počítači. Obsahuje vtipný kvíz pro celou rodinu a žebříček dárků seřazený podle toho, co ti nejvíc pomůže. Každý dárek má reálnou fotku a přímý odkaz na e-shop nebo oficiální stránku.

Žádné build nástroje, žádné závislosti, žádný framework. Jen HTML, CSS a čistý JavaScript.

## Co tu je

- **Seznam přání** — nejžádanější věci nahoře, srdíčka, filtry podle kategorií, fotka a odkaz „Koupit →" u každého dárku.
- **Kvíz pro rodinu** — nejdřív zjistí, jaký jsi dárkový typ (Santa, sob, elf nebo sněhulák), a pak vybere hlavní téma a rozpočet. Po výsledku přiletí confetti.
- **Chytré vyhodnocení** — téma a cena mají přednost, pak rozhoduje osobní shoda. Výsledek ukáže číslo jedna, vysvětlení a užší žebříček. Každý dárkový typ má svou vtipnou vánoční ilustraci.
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
  - `url` je přímý odkaz na konkrétní produkt nebo oficiální stránku služby. Tlačítko „Koupit →" otevře právě ten odkaz.
  - `image` je cesta k místní fotce produktu, např. `"images/sony-xm6.jpg"`. Fotky jsou v repozitáři, takže se nerozbijí, když je e-shop změní. Když se obrázek nenačte, zůstane emoji.
  - `benefit` je věta „k čemu mi to bude" — praktické využití.
  - `why` je osobní „proč to chci" — zobrazuje se na kartě i ve výsledku kvízu.
- `QUIZ` — otázky a odpovědi. Každá odpověď může přidat `traits` (např. `{ playful: 3 }`), `categories` (téma dárku) nebo nastavit `budget` (`low`, `mid`, `high`, `any`). Otázka „Jaký jsi dárce?" nastavuje `giver`. Poslední otázka musí zůstat rozpočtová. Odpověď s `absurd: true` se zobrazí jako zvýrazněná vtipná volba.
- `CATEGORY_META` — české názvy, emoji a popisky témat, které se ukážou ve výsledku.
- `GIVERS` — pět dárkových typů s popiskem a ilustrací v `images/givers/`.
- `TRAITS` / `BUDGET_LABELS` — české popisky použité ve výsledcích.

Když změníš `category` u dárku, filtr se aktualizuje sám. Barvy a fonty jsou nahoře v `styles.css` v `:root`.

Fotky produktů jsou v adresáři **`images/`**. Doporučený formát je JPEG, ideálně do 1000 px na delší straně. Soubory se commitnou spolu s `data.js`, takže web nezávisí na hotlinkování z e-shopů.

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
