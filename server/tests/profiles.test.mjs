import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createApp } from '../src/http.mjs';
import { createProfileStore } from '../src/profiles.mjs';
import { migrateProfiles } from '../src/migrateProfiles.mjs';

async function start(t, profilesDirectory) {
  const server = createApp({ profilesDirectory });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const url = `http://127.0.0.1:${server.address().port}`;
  const request = (path, options) => fetch(`${url}${path}`, options);
  request.close = () => new Promise((resolve) => server.close(resolve));
  return request;
}

async function storage(t) {
  const directory = await mkdtemp(join(tmpdir(), 'figured-test-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  return directory;
}

function createProfile(request, name) {
  return request('/api/profiles', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
}

function patchAssessment(request, profile, entry, patch) {
  return request(`/api/profiles/${profile.id}/symptoms/${entry}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch),
  });
}

test('overlapping fit saves preserve existing impact, examples, and profile isolation', async (t) => {
  const directory = await storage(t);
  const request = await start(t, directory);
  const first = await (await createProfile(request, 'First')).json();
  const second = await (await createProfile(request, 'Second')).json();
  first.symptoms['symptom-001'] = { impactRating: 4, personalExamples: ['First example', 'Second example'] };
  await createProfileStore(directory).save(first);
  const responses = await Promise.all([
    patchAssessment(request, first, 'symptom-001', { fitRating: 1 }),
    patchAssessment(request, first, 'symptom-003', { fitRating: 5 }),
  ]);
  assert.deepEqual(responses.map(({ status }) => status), [200, 200]);
  assert.deepEqual(await responses[0].json(), { ...first.symptoms['symptom-001'], fitRating: 1 });
  await request.close();
  const reopened = await start(t, directory);
  const saved = await (await reopened(`/api/profiles/${first.id}/state`)).json();
  assert.deepEqual(saved.symptoms['symptom-001'], { ...first.symptoms['symptom-001'], fitRating: 1 });
  assert.equal(saved.symptoms['symptom-003'].fitRating, 5);
  assert.deepEqual(await (await reopened(`/api/profiles/${second.id}/state`)).json(), second);
});

test('invalid fit values and unknown catalog entries do not change a profile', async (t) => {
  const request = await start(t, await storage(t));
  const profile = await (await createProfile(request, 'Personal')).json();
  for (const fitRating of [0, 6, 1.5, '3', null]) {
    assert.equal((await patchAssessment(request, profile, 'symptom-001', { fitRating })).status, 400);
  }
  assert.equal((await patchAssessment(request, profile, 'unknown', { fitRating: 2 })).status, 404);
  assert.deepEqual(await (await request(`/api/profiles/${profile.id}/state`)).json(), profile);
});

test('rating errors distinguish a missing profile, catalog entry, and API route', async (t) => {
  const request = await start(t, await storage(t));
  const profile = await (await createProfile(request, 'Personal')).json();
  const missingProfile = await patchAssessment(request, { id: 'missing' }, 'symptom-001', { fitRating: 1 });
  const missingEntry = await patchAssessment(request, profile, 'missing', { fitRating: 1 });
  const missingRoute = await request('/api/unknown', { method: 'PATCH' });
  for (const [response, code] of [
    [missingProfile, 'profile_not_found'],
    [missingEntry, 'catalog_entry_not_found'],
    [missingRoute, 'not_found'],
  ]) {
    assert.equal(response.status, 404);
    assert.equal((await response.json()).error.code, code);
  }
});

test('notes-only and combined saves survive restart and can clear a note', async (t) => {
  const directory = await storage(t);
  const request = await start(t, directory);
  const profile = await (await createProfile(request, 'Personal')).json();
  const notesOnly = await patchAssessment(request, profile, 'symptom-001', { personalExperience: 'Example 2' });
  assert.equal(notesOnly.status, 200);
  assert.deepEqual(await notesOnly.json(), { personalExamples: ['Example 2'] });
  const combined = await patchAssessment(request, profile, 'symptom-003', { fitRating: 3, personalExperience: 'Another example' });
  assert.equal(combined.status, 200);
  assert.equal((await patchAssessment(request, profile, 'symptom-003', { personalExperience: [] })).status, 400);
  await request.close();
  const reopened = await start(t, directory);
  const saved = await (await reopened(`/api/profiles/${profile.id}/state`)).json();
  assert.deepEqual(saved.symptoms, {
    'symptom-001': { personalExamples: ['Example 2'] },
    'symptom-003': { fitRating: 3, personalExamples: ['Another example'] },
  });
  const cleared = await patchAssessment(reopened, profile, 'symptom-003', { personalExperience: '' });
  assert.deepEqual(await cleared.json(), { fitRating: 3, personalExamples: [] });
});

test('a new profile stores only personal assessments and browses a shared translated catalog', async (t) => {
  const request = await start(t, await storage(t));
  assert.deepEqual(await (await request('/api/profiles')).json(), { profiles: [] });

  const response = await createProfile(request, '  אישי  ');
  assert.equal(response.status, 201);
  const profile = await response.json();
  assert.equal(profile.name, 'אישי');
  assert.match(profile.id, /^[a-f\d-]{36}$/);
  assert.deepEqual(profile.symptoms, {});
  assert.deepEqual(Object.keys(profile).sort(), ['id', 'name', 'symptoms']);
  const catalog = await (await request('/api/catalog')).json();
  const source = JSON.parse(await readFile(new URL('../../data/catalog.json', import.meta.url), 'utf8'));
  assert.deepEqual(catalog.categories, source.categories.map(({ id, colorKey, symptoms }) => ({
    id, name: `categories.${id}.name`, colorKey, entryIds: symptoms.map((symptom) => symptom.id),
  })));
  const categoryIds = catalog.categories.map(({ id }) => id);
  const symptomIds = catalog.categories.flatMap((category) => category.entryIds);
  assert.equal(new Set(categoryIds).size, categoryIds.length);
  assert.equal(new Set(symptomIds).size, symptomIds.length);
  for (const language of ['he', 'en']) {
    assert.deepEqual(Object.keys(catalog.translations[language].categories).sort(), categoryIds.toSorted());
    assert.deepEqual(Object.keys(catalog.translations[language].symptoms).sort(), symptomIds.toSorted());
    for (const category of catalog.categories) {
      assert.ok(catalog.translations[language].categories[category.id].name);
    }
    for (const id of symptomIds) {
      assert.ok(catalog.translations[language].symptoms[id].name);
      assert.ok(catalog.translations[language].symptoms[id].generalDescription);
    }
  }
  for (const { id, name, symptoms } of source.categories) {
    assert.equal(catalog.translations.en.categories[id].name, name);
    for (const { id: symptomId, name, generalDescription } of symptoms) {
      assert.deepEqual(catalog.translations.en.symptoms[symptomId], { name, generalDescription });
    }
  }

  const listing = await (await request('/api/profiles')).json();
  assert.equal(listing.profiles.length, 1);
  assert.equal(listing.profiles[0].id, profile.id);
  assert.equal(listing.profiles[0].name, 'אישי');
  assert.deepEqual(await (await request(`/api/profiles/${profile.id}/state`)).json(), profile);
});

test('blank profile names are rejected without creating files', async (t) => {
  const directory = await storage(t);
  const request = await start(t, directory);
  for (const name of ['', '  ']) {
    const response = await createProfile(request, name);
    assert.equal(response.status, 400);
    assert.equal((await response.json()).error.code, 'invalid_name');
  }
  assert.deepEqual(await readdir(directory), []);
});

test('malformed saved state is reported on list and load without replacing the file', async (t) => {
  const directory = await storage(t);
  const request = await start(t, directory);
  const profile = await (await createProfile(request, 'בדיקה')).json();
  const file = join(directory, `${profile.id}.json`);
  for (const malformed of ['{broken']) {
    await writeFile(file, malformed);
    for (const path of ['/api/profiles', `/api/profiles/${profile.id}/state`]) {
      const response = await request(path);
      assert.equal(response.status, 500);
      assert.equal((await response.json()).error.code, 'invalid_profile');
    }
    assert.equal(await readFile(file, 'utf8'), malformed);
  }
});

test('personal assessments survive restart independently of other profiles and the catalog', async (t) => {
  const directory = await storage(t);
  const baseFiles = ['data/catalog.json', 'locales/he.json', 'locales/en.json'].map(file => new URL(`../../${file}`, import.meta.url));
  const original = await Promise.all(baseFiles.map((file) => readFile(file, 'utf8')));
  const request = await start(t, directory);
  const first = await (await createProfile(request, '../שם פרטי')).json();
  const second = await (await createProfile(request, '../שם פרטי')).json();
  assert.notEqual(first.id, second.id);
  assert.deepEqual((await readdir(directory)).sort(), [`${first.id}.json`, `${second.id}.json`].sort());
  // Seed an already-edited profile on disk; entry editing is a later ticket.
  first.symptoms['symptom-001'] = { impactRating: 4, personalExamples: ['הערה שנשמרה', 'דוגמה נוספת'] };
  await writeFile(join(directory, `${first.id}.json`), JSON.stringify(first));
  await request.close();
  const restarted = await start(t, directory);
  assert.deepEqual(await (await restarted(`/api/profiles/${first.id}/state`)).json(), first);
  assert.deepEqual(await (await restarted(`/api/profiles/${second.id}/state`)).json(), second);
  assert.deepEqual(await Promise.all(baseFiles.map((file) => readFile(file, 'utf8'))), original);
});

test('failed profile creation returns an error without claiming success', async (t) => {
  const directory = await storage(t);
  const blockedDirectory = join(directory, 'file-not-directory');
  await writeFile(blockedDirectory, 'keep');
  const request = await start(t, blockedDirectory);
  assert.equal((await createProfile(request, 'בדיקה')).status, 500);
  assert.equal(await readFile(blockedDirectory, 'utf8'), 'keep');
  assert.deepEqual(await readdir(directory), ['file-not-directory']);
});


test('legacy conversion preserves ratings and examples and backs up the complete original once', async (t) => {
  const directory = await storage(t);
  const legacy = {
    id: 'legacy', name: 'Personal', formatVersion: 1, revision: 3,
    categories: [{ id: 'category-01', entryIds: ['symptom-001'] }],
    entries: [
      { id: 'symptom-001', impactRating: 4, personalExperience: 'My example', archived: true },
      { id: 'symptom-002', impactRating: null, personalExperience: '', archived: false },
    ],
    translations: { he: { symptoms: { 'symptom-001': { name: 'Custom name' } } } },
  };
  const original = JSON.stringify(legacy);
  await writeFile(join(directory, 'legacy.json'), original);
  const store = createProfileStore(directory);
  const fresh = await store.create('Fresh');
  assert.equal(await migrateProfiles(directory), 1);
  assert.equal(await readFile(join(directory, 'legacy.json.bak'), 'utf8'), original);
  assert.deepEqual(await store.load('legacy'), {
    id: 'legacy', name: 'Personal', symptoms: {
      'symptom-001': { impactRating: 4, personalExamples: ['My example'] },
      'symptom-002': { impactRating: null, personalExamples: [] },
    },
  });
  assert.deepEqual(await store.load(fresh.id), fresh);
  assert.equal(await migrateProfiles(directory), 0);
  assert.equal(await readFile(join(directory, 'legacy.json.bak'), 'utf8'), original);
});
