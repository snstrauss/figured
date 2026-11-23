import { writeFile } from 'node:fs/promises';
import { catalogEnglishTranslations, readCatalog } from './catalog.mjs';

const translations = catalogEnglishTranslations(await readCatalog());
await writeFile(new URL('../../locales/en.json', import.meta.url), `${JSON.stringify(translations, null, 2)}\n`);
console.log('Generated locales/en.json from data/catalog.json.');
