const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs').promises;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(__dirname));

const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'items.json');

async function ensureDataFile() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    try {
      await fs.access(DATA_FILE);
    } catch (err) {
      await fs.writeFile(DATA_FILE, '[]', 'utf8');
    }
  } catch (err) {
    console.error('Error ensuring data file:', err);
  }
}

async function readItems() {
  await ensureDataFile();
  const content = await fs.readFile(DATA_FILE, 'utf8');
  return JSON.parse(content || '[]');
}

async function writeItems(items) {
  await ensureDataFile();
  await fs.writeFile(DATA_FILE, JSON.stringify(items, null, 2), 'utf8');
}

// API endpoints for items (JSON persistence)
app.get('/api/items', async (req, res) => {
  try {
    const items = await readItems();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Unable to read items' });
  }
});

app.post('/api/items', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.toString().trim()) return res.status(400).json({ error: 'Text required' });
    const items = await readItems();
    const item = { id: Date.now().toString(), text: text.toString() };
    items.push(item);
    await writeItems(items);
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: 'Unable to create item' });
  }
});

app.put('/api/items/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Text required' });
    const items = await readItems();
    const idx = items.findIndex(i => i.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Not found' });
    items[idx].text = text.toString();
    await writeItems(items);
    res.json(items[idx]);
  } catch (err) {
    res.status(500).json({ error: 'Unable to update item' });
  }
});

app.delete('/api/items/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const items = await readItems();
    const filtered = items.filter(i => i.id !== id);
    if (filtered.length === items.length) return res.status(404).json({ error: 'Not found' });
    await writeItems(filtered);
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ error: 'Unable to delete item' });
  }
});

// Static page routes
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.get('/hizmetler', (req, res) => res.sendFile(path.join(__dirname, 'services.html')));
app.get('/hakkimizda', (req, res) => res.sendFile(path.join(__dirname, 'about.html')));
app.get('/iletisim', (req, res) => res.sendFile(path.join(__dirname, 'contact.html')));
app.get('/giris', (req, res) => res.sendFile(path.join(__dirname, 'login.html')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));