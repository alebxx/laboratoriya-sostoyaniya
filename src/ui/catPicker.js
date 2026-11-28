// =====================================================================
// Выбор котика-персонажа (первый вход и «Настройки и данные»).
// Каждый вариант — крупная карточка с котиком, именем и окрасом.
// Закрытые котики видны, но выбрать их нельзя — под ними написано,
// за что они откроются (src/logic/unlocks.js).
// =====================================================================
import { CATS, mascot } from './mascot.js';
import { escapeHtml } from './helpers.js';
import { icon } from './icons.js';
import { unlockText } from '../logic/unlocks.js';

export function catPickerHtml(name, selected, unlocked = CATS.map((c) => c.id)) {
  return `
    <fieldset>
      <legend>Какой котик будет вашим персонажем?</legend>
      <div class="cat-picker">
        ${CATS.map((c) => {
          const open = unlocked.includes(c.id);
          return `
          <label class="cat-option ${open ? '' : 'is-locked'}">
            <input type="radio" name="${name}" value="${c.id}" ${c.id === selected ? 'checked' : ''} ${open ? '' : 'disabled'} />
            ${mascot('greet', { cat: c.id, size: 96 })}
            <strong>${escapeHtml(c.name)}</strong>
            <span>${escapeHtml(c.description)}</span>
            ${open ? '' : `<span class="cat-lock">${icon('Lock', 16)}Откроется: ${escapeHtml(unlockText(c.id))}</span>`}
          </label>`;
        }).join('')}
      </div>
    </fieldset>`;
}

// Выбранный в форме котик.
export function readCatPicker(root, name) {
  return root.querySelector(`input[name="${name}"]:checked`)?.value || CATS[0].id;
}
