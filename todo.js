const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, items: [] };
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function parseId(raw) {
  if (!raw || !/^[1-9]\d*$/.test(raw)) {
    fail('Số việc không hợp lệ.');
  }
  return Number(raw);
}

function validateTitle(raw) {
  if (typeof raw !== 'string' || raw.trim().length === 0) {
    fail('Tên việc không được rỗng.');
  }
  return raw;
}

const [, , cmd, ...args] = process.argv;

if (cmd === 'add') {
  const title = validateTitle(args[0]);
  const data = loadData();
  const item = { id: data.nextId, title, done: false };
  data.nextId += 1;
  data.items.push(item);
  saveData(data);
  console.log(`Đã thêm #${item.id}: ${item.title}`);
} else if (cmd === 'list') {
  const data = loadData();
  if (data.items.length === 0) {
    console.log('Chưa có việc nào.');
  } else {
    const sorted = [...data.items].sort((a, b) => a.id - b.id);
    for (const item of sorted) {
      const mark = item.done ? 'x' : ' ';
      console.log(`#${item.id} [${mark}] ${item.title}`);
    }
  }
} else if (cmd === 'done') {
  const id = parseId(args[0]);
  const data = loadData();
  const item = data.items.find((t) => t.id === id);
  if (!item) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  item.done = true;
  saveData(data);
  console.log(`Đã xong #${item.id}: ${item.title}`);
} else if (cmd === 'rename') {
  const id = parseId(args[0]);
  const newTitle = validateTitle(args[1]);
  const data = loadData();
  const item = data.items.find((t) => t.id === id);
  if (!item) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  item.title = newTitle;
  saveData(data);
  console.log(`Đã đổi tên #${item.id}: ${item.title}`);
} else {
  fail('Cách dùng: node todo.js <add|list|done|rename> [tham số]');
}
