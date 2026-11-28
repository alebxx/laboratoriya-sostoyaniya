// Котики открываются за дни с записями и за шаги цикла; демо-данные не считаются.
import { describe, it, expect } from 'vitest';
import { CAT_UNLOCKS, unlockStats, unlockedCats, newlyUnlocked, unlockText } from '../src/logic/unlocks.js';
import { CATS, MASCOT_POSES, mascot } from '../src/ui/mascot.js';

const day = (i) => `2026-03-${String(i + 1).padStart(2, '0')}`;
const diary = (n, extra = {}) => Array.from({ length: n }, (_, i) => ({ day: day(i), ...extra }));
const empty = { diary: [], pvtSessions: [], hypotheses: [], experiments: [] };

describe('открытие котиков', () => {
  it('у каждого котика есть условие, и только у них', () => {
    expect(CAT_UNLOCKS.map((u) => u.cat)).toEqual(CATS.map((c) => c.id));
    for (const c of CATS) expect(unlockText(c.id)).toBeTruthy();
  });
  it('сначала открыта только Пипетка', () => {
    expect(unlockedCats(unlockStats(empty, '2026-03-10'))).toEqual(['pipetka']);
  });
  it('3, 7 и 14 дней с записью открывают Мензурку, Бюретку и Ступку', () => {
    expect(unlockedCats(unlockStats({ ...empty, diary: diary(3) }, '2026-03-20'))).toEqual(['pipetka', 'menzurka']);
    expect(unlockedCats(unlockStats({ ...empty, diary: diary(7) }, '2026-03-20'))).toContain('buretka');
    expect(unlockedCats(unlockStats({ ...empty, diary: diary(13) }, '2026-03-20'))).not.toContain('stupka');
    expect(unlockedCats(unlockStats({ ...empty, diary: diary(14) }, '2026-03-20'))).toContain('stupka');
  });
  it('задания: тест, своя гипотеза, стратегия начата и завершена', () => {
    const exp = { schedule: [{ day: '2026-03-01' }, { day: '2026-03-05' }], result: null };
    const s = unlockStats({
      diary: [],
      pvtSessions: [{ status: 'completed', practice: false }, { status: 'completed', practice: true }],
      hypotheses: [{ id: 'h' }],
      experiments: [exp],
    }, '2026-03-10');
    expect(s).toMatchObject({ pvtSessions: 1, hypotheses: 1, experimentsStarted: 1, experimentsFinished: 1 });
    expect(unlockedCats(s)).toEqual(['pipetka', 'kolba', 'retorta', 'kaplya', 'probirka']);
  });
  it('демо-данные не считаются', () => {
    expect(unlockedCats(unlockStats({ ...empty, diary: diary(20, { demo: true }) }, '2026-03-25'))).toEqual(['pipetka']);
  });
  it('открытый котик остаётся открытым, выбранный — тоже', () => {
    expect(unlockedCats(unlockStats(empty, '2026-03-10'), ['pipetka', 'buretka'], 'stupka')).toEqual(['pipetka', 'buretka', 'stupka']);
  });
  it('только что открытые', () => {
    expect(newlyUnlocked(['pipetka'], ['pipetka', 'menzurka', 'kolba'])).toEqual(['menzurka', 'kolba']);
  });
});

describe('новые позы котиков', () => {
  it('у радости глаза-дужки вместо кружков, у всех поз нет заготовок', () => {
    const party = mascot('party', { cat: 'pipetka' });
    expect(party).not.toContain('r="10.5"');
    expect(party).toContain('Q74 88');
    for (const pose of MASCOT_POSES) expect(mascot(pose)).not.toContain('{{');
  });
});
