# Perry the Climber

Osobní lezecký web v češtině. Pozvánky pro rok 2027 najdeš na [GitHub Pages](https://perrytheclimber.cz/vyjezdy/).

## Vývoj

Použij Node.js 24 a npm.

```sh
npm install
npm run dev
```

Otevři adresu s cestou `/`. Pro ověření spusť `npm run build`, `npm test` a `npm run preview`.

## Úpravy obsahu

- Stránku skládá `src/pages/index.astro`.
- Pozvánky jsou v `src/components/Poland.astro` a `Austria.astro`. U fotografií zachovej údaje o autorech a licencích.
- Vybavení, předpověď a domluvu najdeš v komponentách Equipment, Weather a Join.
- Při změně termínu uprav také zvýraznění dnů v `src/scripts/weather.js`.
- Vzhled určuje `src/styles/site.css`.

Výstupem sestavení je složka `dist/`. GitHub Pages publikuje soubory z kořene větve `main`. Při vydání zachovej `CNAME` a `.nojekyll`. CI ověří sestavení a uloží výstup jako artefakt. Samo web nepublikuje.
