const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, items: [] };
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const [, , cmd, ...args] = process.argv;

if (cmd === 'add') {
  const title = args[0];
  if (!title || !title.trim()) {
    fail('Tên việc không được rỗng.');
  }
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
  const id = Number(args[0]);
  if (!Number.isInteger(id) || id <= 0) {
    fail('Số việc không hợp lệ.');
  }
  const data = loadData();
  const item = data.items.find((x) => x.id === id);
  if (!item) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  item.done = true;
  saveData(data);
  console.log(`Đã xong #${item.id}: ${item.title}`);
} else if (cmd === 'rename') {
  const id = Number(args[0]);
  const newTitle = args[1];
  if (!Number.isInteger(id) || id <= 0) {
    fail('Số việc không hợp lệ.');
  }
  if (!newTitle || !newTitle.trim()) {
    fail('Tên việc mới không được rỗng.');
  }
  const data = loadData();
  const item = data.items.find((x) => x.id === id);
  if (!item) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  item.title = newTitle;
  saveData(data);
  console.log(`Đã đổi tên #${item.id}: ${item.title}`);
} else {
  fail('Cách dùng: node todo.js <add|list|done|rename> [tham số]');
}
