/* Selecting equations with the mouse. KaTeX builds an equation from many small boxes, so the browser highlights only pieces of it. Here every equation the selection touches is highlighted whole, and copy gives clean text, like ∂u/∂x = 2x/(x²+y²) − 1/x. */
(() => {
  let on = [], wait = 0;
  const box = n => (n?.nodeType === 1 ? n : n?.parentElement)?.closest('.katex');
  const touched = r => { const k = box(r.commonAncestorContainer), c = r.commonAncestorContainer; return k ? [k] : c.querySelectorAll ? [...c.querySelectorAll('.katex')].filter(x => r.intersectsNode(x)) : []; };
  const range = () => { const s = getSelection(); return s.rangeCount && !s.isCollapsed ? s.getRangeAt(0) : null; };
  function paint() { wait = 0; const r = range(), now = r ? touched(r) : []; on.forEach(k => { if (!now.includes(k)) k.classList.remove('picked'); }); now.forEach(k => k.classList.add('picked')); on = now; }
  document.addEventListener('selectionchange', () => { wait ||= requestAnimationFrame(paint); });

  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '−': '⁻', '-': '⁻', n: 'ⁿ' };
  const whole = s => /^\([^()]*\)[⁰-⁹²³¹]*$/.test(s), wrap = s => /^[\p{L}\d.∂]?$|^[\d.]+$|^[∂d]\p{L}$/u.test(s) || whole(s) ? s : `(${s})`;
  const top = s => /[\s+−\-=]/.test(s) && !whole(s) ? `(${s})` : s;
  const up = s => s && [...s].every(c => SUP[c]) ? [...s].map(c => SUP[c]).join('') : '^' + wrap(s);
  function say(n) {                                                              // the text of one MathML node
    const c = [...n.children], t = i => say(c[i]).trim(), all = () => c.map(say).join('');
    switch (n.localName) {
      case 'annotation': return '';
      case 'mfrac': { const q = `${top(t(0))}/${wrap(t(1))}`, x = n.nextElementSibling; return x && !/^(mo|mspace|mtext)$/.test(x.localName) ? `(${q})` : q; }
      case 'msqrt': return `√${wrap(all().trim())}`;
      case 'mroot': return `${up(t(1))}√${wrap(t(0))}`;
      case 'msup': return t(0) + up(t(1));
      case 'msub': case 'munder': return `${t(0)}_${wrap(t(1))}`;
      case 'msubsup': case 'munderover': return t(0) === '∫' ? `∫[${t(1)} to ${t(2)}] ` : `${t(0)}_${wrap(t(1))}${up(t(2))}`;
      case 'mtable': return c.map(say).join('; ');
      case 'mtr': return c.map(x => say(x).trim()).join(', ');
      case 'mspace': return ' ';
      case 'mo': { const s = n.textContent.replace(/[\u2061-\u2064]/g, ''); return /^[=<>≤≥≠→⇒≅+]$/.test(s) || (s === '−' && n.previousElementSibling && !/[=(<>≤≥≠→⇒]$/.test(n.previousElementSibling.textContent.trim())) ? ` ${s} ` : s || ' '; }
      default: return c.length ? all() : n.textContent.replace(/\u00a0/g, ' ');
    }
  }
  const words = k => { const m = k.querySelector('math'); return m ? say(m).replace(/\s+/g, ' ').trim() : k.textContent; };
  document.addEventListener('copy', e => {
    if (e.target.closest?.('input, textarea, [contenteditable]')) return;
    let r = range(); const L = r ? touched(r) : []; if (!L.length) return;
    r = r.cloneRange(); const a = box(r.startContainer), z = box(r.endContainer); if (a) r.setStartBefore(a); if (z) r.setEndAfter(z);
    const f = r.cloneContents(); f.querySelectorAll('[hidden], details:not([open]) > :not(summary)').forEach(b => b.remove()); f.querySelectorAll('.katex').forEach(k => k.replaceWith(words(k)));      // what is still closed is not copied
    f.querySelectorAll('button').forEach(b => b.remove()); f.querySelectorAll('li, p, .eq, h1, h2, h3, h4, br, tr, summary').forEach(b => b.after('\n'));
    const d = document.createElement('div'); d.append(f); e.clipboardData.setData('text/plain', d.textContent.replace(/[ \t]+/g, ' ').replace(/ *\n[\s]*/g, '\n').trim()); e.preventDefault();
  });
})();
