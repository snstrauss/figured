import { createServer } from 'node:http';
import { loadCatalog, readCatalog } from './catalog.mjs';
import { createProfileStore, ProfileError } from './profiles.mjs';

async function readJson(request) {
  request.setEncoding('utf8');
  let body = '';
  for await (const part of request) body += part;
  try { return JSON.parse(body); } catch { throw new ProfileError(400, 'invalid_request', 'Invalid JSON.'); }
}

function assessmentChanges(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new ProfileError(400, 'invalid_request', 'Provide a fit rating or personal experience.');
  }
  const { fitRating, personalExperience } = data;
  if (fitRating !== undefined && ![1, 2, 3, 4, 5].includes(fitRating)) {
    throw new ProfileError(400, 'invalid_request', 'A fit rating must be an integer from 1 to 5.');
  }
  if (personalExperience !== undefined && typeof personalExperience !== 'string') {
    throw new ProfileError(400, 'invalid_request', 'Personal experience must be text.');
  }
  const changes = {};
  if (fitRating !== undefined) changes.fitRating = fitRating;
  if (personalExperience !== undefined) {
    changes.personalExamples = personalExperience.trim() ? [personalExperience] : [];
  }
  if (!Object.keys(changes).length) {
    throw new ProfileError(400, 'invalid_request', 'Provide a fit rating or personal experience.');
  }
  return changes;
}

async function patchAssessment(store, request, profileId, entryId) {
  const changes = assessmentChanges(await readJson(request));
  const catalog = await readCatalog();
  if (!catalog.categories.some(({ symptoms }) => symptoms.some(({ id }) => id === entryId))) {
    throw new ProfileError(404, 'catalog_entry_not_found', 'Catalog entry not found.');
  }
  return store.updateAssessment(profileId, entryId, changes);
}

export function createApp({ profilesDirectory }) {
  const store = createProfileStore(profilesDirectory);
  return createServer(async (request, response) => {
    const json = (status, data) => {
      response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      response.end(JSON.stringify(data));
    };
    try {
      const path = new URL(request.url, 'http://localhost').pathname;
      if (request.method === 'GET' && path === '/api/catalog') return json(200, await loadCatalog());
      if (request.method === 'GET' && path === '/api/profiles') return json(200, { profiles: await store.list() });
      if (request.method === 'POST' && path === '/api/profiles') {
        const data = await readJson(request);
        return json(201, await store.create(data.name));
      }
      const state = path.match(/^\/api\/profiles\/([^/]+)\/state$/);
      if (request.method === 'GET' && state) return json(200, await store.load(state[1]));
      const assessment = path.match(/^\/api\/profiles\/([^/]+)\/symptoms\/([^/]+)$/);
      if (request.method === 'PATCH' && assessment) {
        return json(200, await patchAssessment(store, request, assessment[1], assessment[2]));
      }
      json(404, { error: { code: 'not_found', message: 'Not found.' } });
    } catch (error) {
      if (error instanceof ProfileError) return json(error.status, { error: { code: error.code, message: error.message } });
      json(500, { error: { code: 'storage_error', message: 'Could not access profile storage. Check the local files and permissions, then try again.' } });
    }
  });
}
