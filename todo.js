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

function parseId(raw) {
  if (!raw || !/^[1-9]\d*$/.test(raw)) return null;
  return Number(raw);
}

const [, , cmd, ...args] = process.argv;

function parseDueDate(dueStr) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dueStr || '');
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const d = new Date(Date.UTC(year, month - 1, day));
  if (
    d.getUTCFullYear() !== year ||
    d.getUTCMonth() + 1 !== month ||
    d.getUTCDate() !== day
  ) {
    return null;
  }
  return dueStr;
}

if (cmd === 'add') {
  const title = args[0];
  if (!title || !title.trim()) {
    fail('Tên việc không được rỗng.');
  }
  let due = null;
  if (args.includes('--due')) {
    const idx = args.indexOf('--due');
    const dueStr = args[idx + 1];
    due = parseDueDate(dueStr);
    if (!due) {
      fail('Hạn không hợp lệ. Dùng định dạng YYYY-MM-DD có thật.');
    }
  }
  const data = loadData();
  const item = { id: data.nextId, title, done: false };
  if (due) item.due = due;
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
      const duePart = item.due ? ` (hạn ${item.due})` : '';
      console.log(`#${item.id} [${mark}] ${item.title}${duePart}`);
    }
  }
} else if (cmd === 'done') {
  const id = parseId(args[0]);
  if (id === null) {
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
  const id = parseId(args[0]);
  const newTitle = args[1];
  if (id === null) {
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
} else if (cmd === 'delete') {
  const id = parseId(args[0]);
  if (id === null) {
    fail('Số việc không hợp lệ.');
  }
  const data = loadData();
  const idx = data.items.findIndex((x) => x.id === id);
  if (idx === -1) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  const [removed] = data.items.splice(idx, 1);
  saveData(data);
  console.log(`Đã xóa #${removed.id}: ${removed.title}`);
} else {
  fail('Cách dùng: node todo.js <add|list|done|rename|delete> [tham số]');
}
