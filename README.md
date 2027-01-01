# stanleysdigilab.com

Двуезичен статичен сайт на Stanley’s DigiLab. Astro, TypeScript и CSS, без външни услуги и тракери.

## Старт

Нужен е Node.js 22.12 или по-нов.

    npm install
    npm run dev        # http://localhost:4321
    npm run build      # готовият сайт е в dist/
    npm start          # преглед на dist/

Проверки (нужен е Google Chrome, пътят може да се зададе с CHROME=...):

    npm run check:site # връзки, меню, избор на кадри, без JS, намалено движение, LCP и CLS
    BASE=https://stanleysdigilab.com npm run check:site   # същото на живия сайт
    npm run shots      # екранни снимки в screenshots/

## Какво къде се променя

- `src/config.ts`: публичният имейл (`contactEmail`), дали кутията е изпитана (`mailboxTested`) и превключвателят за пускане (`launch`).
- `src/data/i18n.ts`: всички текстове на EN и BG.
- `src/data/projects.ts`: проектите. Полето `film` е незадължително.
- `src/styles/global.css`: целият дизайн.
- `assets-source/`: оригиналите, от които `npm run assets` прави детайлите Metal и Glass и OG кадъра.
- `src/components/BrandLogo.astro` и `public/brand/`: логото F1 „Размах“, champagne за тъмен и ink за светъл фон. Иконите са в `public/`.

## Състояние: публикуван

Сайтът е на https://stanleysdigilab.com от 2027-01-01 и е отворен за търсачките. За да го скриете от тях, сменете `launch` на `false` в `src/config.ts`.

`contact@stanleysdigilab.com` препраща през Cloudflare. MX и TXT записите в DNS са за пощата и не бива да се трият. При смяна на адреса върнете `mailboxTested` на `false` до нов тест: докато е `false`, сайтът е скрит за търсачките.

## Отклонения от макетите

- Българският текст ползва българските форми на буквите (т, д, в, г), както иска текстът на заданието. В макети 01 и 02 заглавието е с общите кирилски форми. Българските са по-широки, затова заглавието е малко по-дребно: около 112 вместо 117 px при 1440 и около 61 вместо 68 px при 390.
- На екрани около 4:3 заглавието е по-малко и флаконът е изместен леко надясно, за да не минава отблясъкът през точката.
- При 1920 px заглавието спира да расте (172 px EN, 130 px BG) по същата причина.
- На страницата на проекта текущата връзка Work / Проекти е подчертана.
- Страница 404 е обща за двата езика.

Полето за филм е подготвено, но не е изпробвано с истински файл.

## Публикуване

При всяка промяна в `main` GitHub Actions прави build и качва `dist/` в GitHub Pages (`.github/workflows/deploy.yml`). Домейнът се задава в Settings, Pages. Файл `CNAME` не е нужен.
