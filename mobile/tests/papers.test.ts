import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getPaper, paperIds, PAPER_SIZE } from '../src/data/papers';
import { getK2Set, k2Rows } from '../src/data/k2';
import { bankSets, practiceId } from '../src/data/bank/sets';
import { k2Result, setProgress } from '../src/store/bank';
import { k2Items } from '../src/data/k2/k2';
import { getSpmItem, spmCategoryOf, spmRows } from '../src/data/spm';
import { chapters, getChapter } from '../src/data/syllabus';
import { parseQuestionText } from '../src/utils/questionText';
import { createInitialState, migrate, reducer } from '../src/store/reducer';
import { exportBackup, parseBackup } from '../src/utils/backup';
import { allDates, dateSortKey, glossary } from '../src/data/extras';
import { clock, displayName } from '../src/utils/date';

const papers = paperIds.map((id) => getPaper(id)!);
const k2Sets = bankSets.filter((s) => s.kertas === 2).map((s) => getK2Set(practiceId(s))!);

/* ───────── Kertas 1 papers ───────── */

test('every Kertas 1 paper has 40 well-formed questions linked to real subtopics', () => {
  assert.ok(papers.length >= 2);
  const ids = new Set<string>();
  for (const p of papers) {
    assert.ok(!ids.has(p.id), `duplicate paper ${p.id}`);
    ids.add(p.id);
    assert.equal(p.q.length, 40, `${p.id} should have 40 questions`);
    assert.equal(p.minutes, 60);
    p.q.forEach((q, i) => {
      const where = `${p.id} soalan ${i + 1}`;
      assert.equal(q.o.length, 4, where);
      assert.equal(new Set(q.o).size, 4, `${where} has duplicate options`);
      assert.ok(q.a >= 0 && q.a <= 3, where);
      assert.ok(q.e.length > 30, `${where} needs the scheme explanation`);
      assert.ok([1, 2, 3].includes(q.lv), where);
      const ch = getChapter(q.c);
      assert.ok(ch, `${where} unknown chapter ${q.c}`);
      if (p.scope === 'T4') assert.equal(ch!.form, 4, `${where} is outside Tingkatan 4`);
      assert.ok(ch!.subtopics.some((s) => s.code === q.t), `${where} unknown subtopic ${q.t} in ${q.c}`);
      assert.ok(parseQuestionText(q.s).length >= 1, where);
    });
  }
  assert.equal(getPaper('nope'), undefined);
});

test('all 150 Kertas 1 sets are in the app, with the totals of the Bank Soalan quality report', () => {
  assert.equal(papers.length, 150);
  assert.ok(papers.every(Boolean));
  assert.equal(getPaper('k1-t4-51'), undefined);
  for (const scope of ['T4', 'T5', 'T4T5'] as const) {
    const q = papers.filter((p) => p.scope === scope).flatMap((p) => p.q);
    assert.equal(q.length, 50 * PAPER_SIZE, scope);
    assert.deepEqual([1, 2, 3].map((lv) => q.filter((x) => x.lv === lv).length), [600, 1000, 400], `${scope} levels`);
    if (scope !== 'T4T5') assert.ok(q.every((x) => x.c.startsWith(scope.toLowerCase())), `${scope} stays inside its form`);
  }
  const t4 = papers.filter((p) => p.scope === 'T4').flatMap((p) => p.q);
  assert.deepEqual([0, 1, 2, 3].map((a) => t4.filter((x) => x.a === a).length), [501, 499, 500, 500]);
});

test('every paper id, scope and number agree', () => {
  for (const s of bankSets) {
    const p = s.kertas === 1 ? getPaper(practiceId(s)) : getK2Set(practiceId(s));
    assert.deepEqual([p?.id, p?.scope, p?.set], [practiceId(s), { t4: 'T4', t5: 'T5', gab: 'T4T5' }[s.scope], s.set]);
  }
});

test('no question kept layout marks from the PDF', () => {
  const texts = [
    ...papers.flatMap((p) => p.q.flatMap((q) => [q.s, q.e, ...q.o])),
    ...k2Sets.flatMap((s) => s.questions.flatMap((q) => [q.title, q.stimulus ?? '', ...q.parts.flatMap((p) => [p.question, ...p.points])])),
  ];
  for (const t of texts) assert.ok(!/[\u2013\u2014\u203a\u2192\ufffd\ue000-\uf8ff]|\[\d+ markah\]|TITIK SEJARAH/.test(t), t);
});

test('answer keys match the Skema Jawapan for the imported sets', () => {
  const key = (id: string) => getPaper(id)!.q.map((q) => 'ABCD'[q.a]).join('');
  assert.equal(key('k1-t4-01'), 'ABCDBACDACBDCABDCBADBCADCBDACBADBCDABCDA');
  assert.equal(key('k1-t4-03'), 'BDACCBADBACBADDCABCDABCDACBADBCADCBDABDC');
  assert.equal(key('k1-penuh-01'), 'BCADABDCABDCBACDABCDADBCADBCABDCBADCBDAC');
  assert.equal(key('k1-penuh-02'), 'ACBBDACDBACDBADCABDCBADCBADCBACDABDCADBC');
  assert.equal(key('k1-t4-02'), 'CAADBCBDACDBBACDABDCBADCBADCBACDBDACBADC');
  assert.equal(key('k1-t4-04'), 'DBBACADCBDACABDCBADCABCDADBCABDCABCDACBD');
  assert.equal(key('k1-t4-05'), 'ACDBDCBACADBCDADBCABCDBACBDADABCADBCDBCA');
  assert.equal(key('k1-t4-06'), 'BACDABCDCABDADCBDACBACDBADCBDACBADCBACDB');
  assert.equal(key('k1-t4-07'), 'CBBDACADBCCADBDACBADCBDACDBACBADACBDACBD');
  assert.equal(key('k1-t4-08'), 'DACBCDADBCABDCABDACABDCBACDBACBBDACDBCAD');
  assert.equal(key('k1-t4-09'), 'ADBCCADBDACBADBCADBCDABCADBCDABCDACBADBC');
  assert.equal(key('k1-t4-10'), 'CADBACBDACDBADCBACDBADCBADCBDACBADBCDABC');
  assert.equal(key('k1-penuh-03'), 'BDACCADBACCDBADBCADBCADBACBDACBDACBDCADB');
  assert.equal(key('k1-penuh-04'), 'DACBADCBADBCADBCADCBACDBCADBCADBCABDCABD');
  assert.equal(key('k1-penuh-05'), 'CBADBCADBCADCBADCBADBACDBACDABDCABCDACBD');
  assert.equal(key('k1-penuh-06'), 'ACDBACBDACDBCADBACDBCABDCABDCADBCDABCDAB');
  assert.equal(key('k1-penuh-07'), 'BCADCBDABCADBCADBACDABCDABCDABCDABCDABCD');
  assert.equal(key('k1-penuh-08'), 'CABDBCADCBADCBADBCADCBDACDBADCBACDABCDBA');
  assert.equal(key('k1-penuh-09'), 'BDACBADCABDCBADCABDCBACDBACDBACDABCDBACD');
  assert.equal(key('k1-penuh-10'), 'CADBACBDCABDCABDACBDBCADBCADBCADBCABDCAD');
});

test('question text parser recognises boxes, tables and statements', () => {
  const blocks = parseQuestionText('Intro\n> a\n> b\n| H1 | H2\n| x | y\nI satu\nII dua\nAkhir');
  assert.deepEqual(
    blocks.map((b) => b.kind),
    ['para', 'box', 'table', 'items', 'para'],
  );
  const box = blocks[1];
  assert.equal(box.kind === 'box' ? box.lines.length : 0, 2);
  const table = blocks[2];
  assert.deepEqual(table.kind === 'table' ? table.rows[1] : [], ['x', 'y']);
});

/* ───────── Kertas 2 ───────── */

test('Kertas 2 sets turn into struktur, esei and KBAT items with marks that add up', () => {
  for (const s of k2Sets) {
    const a = s.questions.filter((q) => q.section === 'A');
    const b = s.questions.filter((q) => q.section === 'B');
    const marks = (qs: typeof a) => qs.reduce((n, q) => n + q.parts.reduce((m, p) => m + p.marks, 0), 0);
    assert.equal(marks(a), 40, `${s.id} section A should total 40`);
    assert.equal(marks(b), 20 * b.length, `${s.id} each essay should total 20`);
    for (const q of s.questions) {
      assert.ok(chapters.some((c) => c.id === q.chapterId), `${s.id} q${q.n}`);
      for (const p of q.parts) {
        assert.ok(p.points.length >= p.marks || p.rubric, `${s.id} q${q.n} ${p.label} has too few points`);
        if (p.rubric) assert.ok(p.kbat, `${s.id} q${q.n} rubric parts are KBAT`);
      }
    }
    assert.equal(s.questions.length, 9, `${s.id} should have 9 questions`);
    assert.deepEqual(s.questions.map((q) => q.n), [1, 2, 3, 4, 5, 6, 7, 8, 9], `${s.id} question numbers`);
    for (const q of s.questions) assert.equal(q.section, q.n <= 4 ? 'A' : 'B', `${s.id} q${q.n} section`);
    for (const q of b) assert.ok(q.parts.some((p) => p.rubric), `${s.id} q${q.n} essay needs a rubric KBAT part`);
    for (const q of a) assert.ok(q.parts.some((p) => p.kbat), `${s.id} q${q.n} needs a KBAT part`);
    const items = k2Items(s);
    assert.equal(items.filter((i) => i.category === 'k2-struktur').length, a.length);
    assert.equal(items.filter((i) => i.category === 'k2-esei').length, b.length);
  }
  assert.equal(k2Sets.length, 150);
  // Totals of the Bank Soalan quality report.
  const parts = k2Sets.flatMap((s) => s.questions.flatMap((q) => q.parts));
  assert.equal(parts.length, 4320);
  assert.equal(parts.filter((p) => p.kbat).length, 1350);
  const points = (scope: string) => k2Sets.filter((s) => s.scope === scope).flatMap((s) => s.questions.flatMap((q) => q.parts.flatMap((p) => p.points))).length;
  assert.deepEqual([points('T4'), points('T5'), points('T4T5')], [9016, 8871, 9091]);
});

test('Kertas 2 lists by chapter match the sets and every row opens', () => {
  assert.equal(k2Rows().length, 1350);
  assert.deepEqual([spmRows('k2-struktur').length, spmRows('k2-esei').length, spmRows('kbat').length], [600, 750, 1350]);
  for (const cat of ['k2-struktur', 'k2-esei', 'kbat'] as const) {
    for (const r of spmRows(cat)) {
      const it = getSpmItem(r.id);
      assert.ok(it, r.id);
      assert.deepEqual([it.category, it.chapterId, it.parts.reduce((n, p) => n + p.marks, 0)], [cat, r.chapterId, r.marks], r.id);
      assert.equal(cat === 'kbat' ? it.parts[0].question : it.title, r.title);
      assert.equal(spmCategoryOf(r.id), cat);
      assert.equal(it.source.status, 'bank');
    }
  }
  assert.equal(getSpmItem('k2-t4-99-s1'), undefined);
});

test('set progress: Kertas 1 uses the best score, Kertas 2 counts Bahagian A and the three best essays', () => {
  let s = createInitialState();
  const [k1, k2] = [bankSets.find((x) => x.id === '1-t5-23')!, bankSets.find((x) => x.id === '2-t5-23')!];
  assert.deepEqual(setProgress(s, k1), { done: false, started: false, percent: null });
  const attempt = { id: 'a', paperId: 'k1-t5-23', answers: [], total: 40, durationSec: 1, at: 1 };
  s = reducer(s, { type: 'recordPaper', attempt: { ...attempt, score: 30 } });
  s = reducer(s, { type: 'recordPaper', attempt: { ...attempt, score: 10 } });
  assert.deepEqual(setProgress(s, k1), { done: true, started: false, percent: 75 });
  const mark = (n: number, score: number, total: number) => (s = reducer(s, { type: 'saveK2Mark', itemId: `k2-t5-23-s${n}`, mark: { score, total, at: 1 } }));
  for (const n of [1, 2, 3, 4]) mark(n, 8, 10);
  mark(5, 5, 20);
  mark(6, 12, 20);
  assert.deepEqual(setProgress(s, k2), { done: false, started: true, percent: null });
  mark(7, 15, 20);
  mark(8, 18, 20);
  assert.equal(k2Result(s, 'k2-t5-23').score, 32 + 18 + 15 + 12);
  assert.deepEqual(setProgress(s, k2), { done: true, started: false, percent: 77 });
});

/* ───────── State: papers, marks, backup ───────── */

test('paper drafts resume, and finishing a paper clears the draft and counts as activity', () => {
  let s = createInitialState();
  const answers = Array(40).fill(-1);
  answers[0] = 2;
  s = reducer(s, { type: 'savePaperDraft', draft: { paperId: 'k1-t4-03', answers, elapsedSec: 120, updatedAt: 1 } });
  assert.equal(s.paperDraft?.answers[0], 2);
  const at = new Date('2026-11-24T10:00:00').getTime();
  s = reducer(s, { type: 'recordPaper', attempt: { id: 'x', paperId: 'k1-t4-03', answers, score: 1, total: 40, durationSec: 300, at } });
  assert.equal(s.paperDraft, null);
  assert.equal(s.paperAttempts.length, 1);
  assert.equal(s.activity['2026-11-24'], 1);
  s = reducer(s, { type: 'saveK2Mark', itemId: 'k2-t4-01-s1', mark: { score: 7, total: 10, at } });
  s = reducer(s, { type: 'saveK2Mark', itemId: 'k2-t4-01-s1', mark: { score: 8, total: 10, at } });
  assert.equal(s.k2Marks['k2-t4-01-s1'].score, 8);
  assert.equal(s.activity['2026-11-24'], 2, 'only the first mark of an item counts as new activity');
  s = reducer(s, { type: 'resetProgress' });
  assert.equal(s.paperAttempts.length, 0);
  assert.deepEqual(s.k2Marks, {});
});

test('old saves gain the new fields, and a backup restores the same progress', () => {
  const old = migrate({ profile: { name: 'Aisyah', form: 5, onboarded: true, createdAt: 1 }, readSubtopics: { 't5-b1-1': 5 } });
  assert.deepEqual(old.paperAttempts, []);
  assert.equal(old.paperDraft, null);
  assert.deepEqual(old.k2Marks, {});

  const text = exportBackup(old);
  const back = parseBackup(`Salinan saya:\n${text}\n`);
  assert.ok(back.ok);
  if (back.ok) {
    assert.equal(back.state.profile.name, 'Aisyah');
    assert.equal(back.state.readSubtopics['t5-b1-1'], 5);
  }
  assert.equal(parseBackup('hello').ok, false);
  assert.equal(parseBackup(text.slice(0, 40)).ok, false);
});

/* ───────── Timeline, glossary, helpers ───────── */

test('timeline is in date order and every entry is dated', () => {
  assert.ok(dateSortKey('Abad ke-1') < dateSortKey('424 M'));
  assert.ok(dateSortKey('424 M') < dateSortKey('1511'));
  assert.ok(dateSortKey('16 Jun 1948') < dateSortKey('18 Jun 1948'));
  assert.ok(dateSortKey('Jun 1948') < dateSortKey('Okt 1948'));
  const d = allDates();
  assert.ok(d.length > 150);
  for (let i = 1; i < d.length; i++) assert.ok(d[i - 1].key <= d[i].key);
  assert.ok(d.every((e) => e.key < Number.MAX_SAFE_INTEGER), 'every date has a year or century');
  assert.ok(glossary().length > 300);
});

test('display name drops bin/binti and the clock formats exam time', () => {
  assert.equal(displayName('Nur Aisyah Binti Abdullah'), 'Nur Aisyah');
  assert.equal(displayName('Muhammad Hafiz bin Ali'), 'Muhammad Hafiz');
  assert.equal(displayName('  Ravi a/l Kumar '), 'Ravi');
  assert.equal(displayName('Mei Ling'), 'Mei Ling');
  assert.equal(clock(3600), '1:00:00');
  assert.equal(clock(59 * 60 + 5), '59:05');
});
