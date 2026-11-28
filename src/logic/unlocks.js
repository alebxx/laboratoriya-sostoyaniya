// =====================================================================
// Котики открываются со временем и за задания.
// Пипетка доступна сразу; остальные — за дни с записями в дневнике
// или за шаги цикла (первый тест, своя гипотеза, проверка стратегии).
// Демо-данные не считаются. Открытый котик остаётся открытым навсегда.
// Функции не трогают базу и интерфейс — их проверяют тесты.
// =====================================================================

// Порядок — как в списке котиков. need(stats) — выполнено ли условие.
export const CAT_UNLOCKS = [
  { cat: 'pipetka', text: 'доступна сразу', need: () => true },
  { cat: 'menzurka', text: '3 дня с записью в дневнике', need: (s) => s.diaryDays >= 3 },
  { cat: 'kolba', text: 'первый тест внимания', need: (s) => s.pvtSessions >= 1 },
  { cat: 'buretka', text: 'неделя наблюдения: 7 дней с записью', need: (s) => s.diaryDays >= 7 },
  { cat: 'retorta', text: 'своя гипотеза зафиксирована', need: (s) => s.hypotheses >= 1 },
  { cat: 'kaplya', text: 'первая стратегия на проверке', need: (s) => s.experimentsStarted >= 1 },
  { cat: 'stupka', text: '14 дней с записью в дневнике', need: (s) => s.diaryDays >= 14 },
  { cat: 'probirka', text: 'первая стратегия проверена до конца', need: (s) => s.experimentsFinished >= 1 },
];

export function unlockText(catId) {
  return CAT_UNLOCKS.find((u) => u.cat === catId)?.text || '';
}

// Сводка по данным (без демо).
//   data — { diary, pvtSessions, hypotheses, experiments }, today — 'ГГГГ-ММ-ДД'.
export function unlockStats(data, today) {
  const real = (list) => (list || []).filter((r) => !r.demo);
  const lastDay = (e) => e.schedule[e.schedule.length - 1].day;
  const experiments = real(data.experiments);
  return {
    diaryDays: new Set(real(data.diary).map((e) => e.day)).size,
    pvtSessions: real(data.pvtSessions).filter((x) => x.status === 'completed' && !x.practice).length,
    hypotheses: real(data.hypotheses).length,
    experimentsStarted: experiments.length,
    experimentsFinished: experiments.filter((e) => e.result || today > lastDay(e)).length,
  };
}

// Какие котики открыты: выполненные условия + уже открытые раньше + выбранный сейчас.
export function unlockedCats(stats, alreadyUnlocked = [], selected = null) {
  const ids = new Set(alreadyUnlocked);
  for (const u of CAT_UNLOCKS) if (u.need(stats)) ids.add(u.cat);
  if (selected) ids.add(selected);
  return CAT_UNLOCKS.map((u) => u.cat).filter((id) => ids.has(id));
}

// Котики, которые открылись только что (их стоит показать на главной).
export function newlyUnlocked(before, after) {
  return after.filter((id) => !before.includes(id));
}
