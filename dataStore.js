const fs = require('fs').promises;
const path = require('path');
const filePath = path.join(__dirname, 'data', 'items.json');

async function getData() {
  const raw = await fs.readFile(filePath, 'utf8');
  return JSON.parse(raw);
}

async function saveData(data) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

function validate(item) {
  if (!item.name || !item.price || !item.size) return false;
  if (!['s', 'm', 'l'].includes(item.size)) return false;
  return true;
}

module.exports = {
  async getAll() {
    return await getData();
  },

  async getOne(id) {
    const items = await getData();
    return items.find(i => i.id === id);
  },

  async create(item) {
    if (!validate(item)) throw new Error("Invalid item");

    const items = await getData();
    const newItem = { ...item, id: Date.now().toString() };
    items.push(newItem);

    await saveData(items);
    return newItem;
  },

  async update(id, changes) {
    const items = await getData();
    const index = items.findIndex(i => i.id === id);
    if (index === -1) throw new Error("Item not found");

    items[index] = { ...items[index], ...changes };
    await saveData(items);
    return items[index];
  },

  async remove(id) {
    const items = await getData();
    const filtered = items.filter(i => i.id !== id);
    await saveData(filtered);
    return { id };
  }
};
