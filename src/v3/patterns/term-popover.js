/**
 * Mayf3 V3 Pattern: Zero-dependency Concept Card Popover Controller.
 *
 * Supports hover (pointer), keyboard focus, and tap/click without triggering
 * parent <summary> accordion toggles. Clamps positioning inside viewport edges.
 */

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Attach concept-card popovers to triggers inside `root`.
 *
 * @param {object} options
 * @param {HTMLElement|Document} [options.root=document] Container to delegate events on.
 * @param {Record<string, {title: string, tag?: string, desc: string, href?: string, linkLabel?: string}>} options.glossary
 * @param {string} [options.triggerSelector='.mf3-term[data-term]']
 * @param {string} [options.popoverClass='mf3-term-popover']
 * @returns {{ close: () => void, destroy: () => void }}
 */
export function initTermPopover({
  root = document,
  glossary = {},
  triggerSelector = '.mf3-term[data-term]',
  popoverClass = 'mf3-term-popover',
} = {}) {
  const pop = document.createElement('div');
  pop.className = popoverClass;
  pop.setAttribute('role', 'tooltip');
  pop.hidden = true;
  document.body.appendChild(pop);

  let activeBtn = null;
  let hideTimer = null;

  function clearHideTimer() {
    if (hideTimer) {
      window.clearTimeout(hideTimer);
      hideTimer = null;
    }
  }

  function close() {
    clearHideTimer();
    pop.hidden = true;
    if (activeBtn) {
      activeBtn.classList.remove('is-open');
      activeBtn.setAttribute('aria-expanded', 'false');
      activeBtn = null;
    }
  }

  function scheduleClose(delayMs = 140) {
    clearHideTimer();
    hideTimer = window.setTimeout(close, delayMs);
  }

  function positionPopover(btn) {
    const rect = btn.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    const margin = 12;
    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(margin, Math.min(left, window.innerWidth - popRect.width - margin));
    let top = rect.bottom + 8;
    if (top + popRect.height > window.innerHeight - margin) {
      top = Math.max(margin, rect.top - popRect.height - 8);
    }
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
  }

  function open(btn) {
    const key = btn.getAttribute('data-term');
    const item = key && glossary[key];
    if (!item) return;
    clearHideTimer();
    if (activeBtn && activeBtn !== btn) {
      activeBtn.classList.remove('is-open');
      activeBtn.setAttribute('aria-expanded', 'false');
    }
    activeBtn = btn;
    activeBtn.classList.add('is-open');
    activeBtn.setAttribute('aria-expanded', 'true');

    const tagHtml = item.tag
      ? `<span class="mf3-term-pop-tag">${escapeHtml(item.tag)}</span>`
      : '';
    const linkHtml = item.href
      ? `<a class="mf3-term-pop-link" href="${escapeHtml(item.href)}">${escapeHtml(item.linkLabel || '查看详情 →')}</a>`
      : '';

    pop.innerHTML =
      `<div class="mf3-term-pop-head"><strong class="mf3-term-pop-title">${escapeHtml(item.title)}</strong>${tagHtml}</div>` +
      `<p class="mf3-term-pop-desc">${escapeHtml(item.desc)}</p>${linkHtml}`;
    pop.hidden = false;
    positionPopover(btn);
  }

  function findTrigger(target) {
    return target && target.closest ? target.closest(triggerSelector) : null;
  }

  function onClick(event) {
    const btn = findTrigger(event.target);
    if (btn) {
      // Prevent toggling a parent <details>/<summary> when tapping inline terms.
      event.preventDefault();
      event.stopPropagation();
      if (activeBtn === btn && !pop.hidden) {
        close();
      } else {
        open(btn);
      }
      return;
    }
    if (!pop.contains(event.target)) {
      close();
    }
  }

  function onPointerOver(event) {
    if (event.pointerType === 'touch') return;
    const btn = findTrigger(event.target);
    if (btn) open(btn);
  }

  function onPointerOut(event) {
    if (event.pointerType === 'touch') return;
    const btn = findTrigger(event.target);
    if (btn && btn === activeBtn) scheduleClose(140);
  }

  function onFocusIn(event) {
    const btn = findTrigger(event.target);
    if (btn) open(btn);
  }

  function onKeyDown(event) {
    if (event.key === 'Escape') close();
  }

  function onScrollOrResize() {
    if (activeBtn && !pop.hidden) positionPopover(activeBtn);
  }

  const onPopEnter = () => clearHideTimer();
  const onPopLeave = () => scheduleClose(140);

  root.addEventListener('click', onClick);
  root.addEventListener('pointerover', onPointerOver);
  root.addEventListener('pointerout', onPointerOut);
  root.addEventListener('focusin', onFocusIn);
  document.addEventListener('keydown', onKeyDown);
  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize, { passive: true });
  pop.addEventListener('pointerenter', onPopEnter);
  pop.addEventListener('pointerleave', onPopLeave);

  return {
    close,
    destroy() {
      close();
      root.removeEventListener('click', onClick);
      root.removeEventListener('pointerover', onPointerOver);
      root.removeEventListener('pointerout', onPointerOut);
      root.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      pop.removeEventListener('pointerenter', onPopEnter);
      pop.removeEventListener('pointerleave', onPopLeave);
      pop.remove();
    },
  };
}
