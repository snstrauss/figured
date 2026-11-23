import { readFile } from 'node:fs/promises';

export async function readCatalog() {
  return JSON.parse(await readFile(new URL('../../data/catalog.json', import.meta.url), 'utf8'));
}

export function catalogEnglishTranslations(catalog) {
  return {
    categories: Object.fromEntries(catalog.categories.map(({ id, name }) => [id, { name }])),
    symptoms: Object.fromEntries(catalog.categories.flatMap(({ symptoms }) =>
      symptoms.map(({ id, name, generalDescription }) => [id, { name, generalDescription }]),
    )),
  };
}

export async function loadCatalog() {
  const [catalog, he] = await Promise.all([
    readCatalog(),
    readFile(new URL('../../locales/he.json', import.meta.url), 'utf8').then(JSON.parse),
  ]);
  const categories = catalog.categories.map(({ id, colorKey, symptoms }) => ({
    id,
    name: `categories.${id}.name`,
    colorKey,
    entryIds: symptoms.map((symptom) => symptom.id),
  }));
  return { categories, translations: { he, en: catalogEnglishTranslations(catalog) } };
}
