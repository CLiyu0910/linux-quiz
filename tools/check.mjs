import { readFileSync, readdirSync } from 'node:fs';
import { Script } from 'node:vm';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const folder = new URL('../public/', import.meta.url);
const homepage = new URL('index.html', folder);
export function check(file = homepage) {
  const html = readFileSync(file, 'utf8');
  const scripts = Array.from(html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi));
  const data = scripts.find(([, attrs]) => /\bid=["']bank["']/.test(attrs));
  assert(data, '未找到题库数据');
  const app = scripts.filter(s => s !== data && !/application\/json/i.test(s[1]));
  assert(app.length && app.some(s => s[2].includes('function grade(')), '未找到判题程序');
  for (const [, , source] of app) new Script(source, { filename: 'index.html' });
  const bank = JSON.parse(data[2]);
  const ids = new Set();
  const counts = { s: 0, m: 0, j: 0, f: 0, b: 0 };
  assert(Array.isArray(bank) && bank.length, '题库为空');
  for (const q of bank) {
    const id = q.id;
    assert(id && !ids.has(id), '题号为空或重复 ' + id);
    ids.add(id);
    assert(['basic','use'].includes(q.level), '缺少基础或应用分类 ' + id);
    assert(Object.hasOwn(counts, q.t) && q.q?.trim() && q.e?.trim(), '缺少题干、题型或解析 ' + id);
    counts[q.t]++;
    if (['s','m','j'].includes(q.t)) {
      assert(Array.isArray(q.o) && new Set(q.o).size === q.o.length && q.o.every(v=>v.trim()), '选项异常 ' + id);
      assert(Array.isArray(q.a) && (q.t === 'm' ? q.a.length >= 2 : q.a.length === 1), '答案个数异常 ' + id);
      assert(new Set(q.a).size === q.a.length && q.a.every(i=>Number.isInteger(i) && i >= 0 && i < q.o.length), '答案下标异常 ' + id);
    } else if (q.t === 'f') {
      assert(q.a.length && q.a.length === (q.q.match(/____/g) || []).length && q.a.every(group=>group.length && group.every(v=>v.trim())), '填空数量异常 ' + id);
    } else {
      assert(q.a?.trim() && Array.isArray(q.k) && q.k.length && q.k.every(k=>Array.isArray(k) && k.length>1), '简答题缺少答案或评分要点 ' + id);
    }
  }
  for (const [type, min] of Object.entries({s:20,m:10,j:10,f:5,b:4})) {
    assert(counts[type] >= min, '无法生成模拟试卷，题型 ' + type + ' 数量不足');
    const use = {s:4,m:2,j:1,f:1,b:1}[type];
    const available = bank.filter(q=>q.t===type&&q.level==='use').length;
    assert(available >= use && counts[type]-available >= min-use,
      '无法按基础 80 分、应用 20 分组卷，题型 ' + type);
  }
  console.log('题库检查通过，共 ' + bank.length + ' 题。');
  return bank;
}
if (resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  assert.deepEqual(readdirSync(folder).sort(), ['_headers','index.html'], '公开目录只能存放题库首页和响应头配置，请将备份移出 public');
  check();
}
