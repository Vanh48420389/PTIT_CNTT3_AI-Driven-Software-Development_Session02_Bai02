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

function parseDueDate(raw) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw || '');
  if (!m) fail('Hạn không hợp lệ. Dùng định dạng YYYY-MM-DD.');
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const d = new Date(Date.UTC(year, month - 1, day));
  if (
    d.getUTCFullYear() !== year ||
    d.getUTCMonth() + 1 !== month ||
    d.getUTCDate() !== day
  ) {
    fail(`Ngày hạn không có thật: "${raw}".`);
  }
  return raw;
}

const [, , cmd, ...args] = process.argv;

if (cmd === 'add') {
  const title = validateTitle(args[0]);
  let due = null;
  const dueIdx = args.indexOf('--due');
  if (dueIdx !== -1) {
    if (args[dueIdx + 1] === undefined) {
      fail('Thiếu ngày sau --due (dạng YYYY-MM-DD).');
    }
    due = parseDueDate(args[dueIdx + 1]);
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
} else if (cmd === 'delete') {
  const id = parseId(args[0]);
  const data = loadData();
  const idx = data.items.findIndex((t) => t.id === id);
  if (idx === -1) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  const [removed] = data.items.splice(idx, 1);
  saveData(data);
  console.log(`Đã xóa #${removed.id}: ${removed.title}`);
} else {
  fail('Cách dùng: node todo.js <add|list|done|rename|delete> [tham số]');
}
