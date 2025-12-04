const dataStore = require('./dataStore');
const { sendJSON, parseBody } = require('./helpers');

module.exports = async (req, res) => {
  const url = req.url;
  const method = req.method;

  // GET all
  if (url === '/api/items' && method === 'GET') {
    const items = await dataStore.getAll();
    return sendJSON(res, 200, true, items, null);
  }

  // CREATE
  if (url === '/api/items' && method === 'POST') {
    const body = await parseBody(req);
    const created = await dataStore.create(body);
    return sendJSON(res, 201, true, created, null);
  }

  // GET one / UPDATE / DELETE
  if (url.startsWith('/api/items/')) {
    const id = url.split('/')[3];

    if (method === 'GET') {
      const item = await dataStore.getOne(id);
      return sendJSON(res, 200, true, item, null);
    }

    if (method === 'PUT') {
      const body = await parseBody(req);
      const updated = await dataStore.update(id, body);
      return sendJSON(res, 200, true, updated, null);
    }

    if (method === 'DELETE') {
      const deleted = await dataStore.remove(id);
      return sendJSON(res, 200, true, deleted, null);
    }
  }

  sendJSON(res, 404, false, null, "Endpoint not found");
};
