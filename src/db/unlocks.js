// =====================================================================
// Обновить список открытых котиков по данным из базы.
// Открытые хранятся в настройке unlockedCats; только что открытые —
// в newCats (их показывает главная, пока человек не нажмёт «Понятно»).
// =====================================================================
import { getAll, getAllSettings, setSetting } from './repo.js';
import { unlockStats, unlockedCats, newlyUnlocked } from '../logic/unlocks.js';
import { dayKeyFor } from '../logic/dates.js';

export async function refreshUnlocks() {
  const [settings, diary, pvtSessions, hypotheses, experiments] = await Promise.all([
    getAllSettings(), getAll('diary'), getAll('pvtSessions'), getAll('hypotheses'), getAll('experiments'),
  ]);
  const before = settings.unlockedCats || ['pipetka'];
  const after = unlockedCats(unlockStats({ diary, pvtSessions, hypotheses, experiments }, dayKeyFor()), before, settings.cat);
  const fresh = newlyUnlocked(before, after);
  if (fresh.length || !settings.unlockedCats) {
    await setSetting('unlockedCats', after);
    if (fresh.length && settings.unlockedCats) await setSetting('newCats', [...(settings.newCats || []), ...fresh]);
  }
  return after;
}
