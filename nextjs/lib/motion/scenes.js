// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:noise
  motionKit.scene('noise', () => {
    const noise = document.getElementById('noise');
    const stage = noise.querySelector('.noise__stage');
    const head = noise.querySelector('.noise__head');
    const chips = [...noise.querySelectorAll('.noise__field > li')];
    let seed = 7;
    const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const chaos = chips.map(() => ({ x: rand(), y: rand(), r: rand(), s: rand() }));
    chips.forEach((chip, i) => motionKit.set(chip, { '--noise-r': `${(chaos[i].r - 0.5) * 70}deg`, '--noise-s': 1.15 + chaos[i].s * 0.45, '--noise-at': 0.06 + chaos[i].s * 0.16 }));
    chips.filter(chip => chip.classList.contains('m-chip-2')).forEach((chip, i) => motionKit.set(chip, { '--noise-lit': 0.68 + i * 0.05 }));
    const layoutBox = element => {
      let x = 0, y = 0, node = element;
      while (node && node !== stage) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent; }
      return { x, y, w: element.offsetWidth, h: element.offsetHeight };
    };
    motionKit.measure(() => {
      const sw = stage.offsetWidth, sh = stage.offsetHeight, h = layoutBox(head), headBottom = h.y + h.h;
      chips.forEach((chip, i) => {
        const c = layoutBox(chip), tx = sw * (0.07 + chaos[i].x * 0.86);
        let ty = sh * (0.12 + chaos[i].y * 0.78);
        if (tx < h.x + h.w + 40 && ty < headBottom + 80) ty = headBottom + 80 + chaos[i].y * (sh - headBottom - 120);
        motionKit.set(chip, { '--noise-x': `${tx - (c.x + c.w / 2)}px`, '--noise-y': `${ty - (c.y + c.h / 2)}px` });
      });
    });
  });

  // scene-script:sources
  motionKit.scene('sources', () => {
    const list = document.querySelector('#sources .sources__cols');
    const cols = [...list.children];
    motionKit.measure(() => {
      const box = list.getBoundingClientRect(), n = cols.length;
      const inRow = n > 1 && Math.abs(cols[0].offsetTop - cols[1].offsetTop) < 2;
      cols.forEach((col, i) => {
        const style = getComputedStyle(col), w = parseFloat(style.width), h = parseFloat(style.height);
        const left = col.offsetLeft - list.offsetLeft, top = col.offsetTop - list.offsetTop;
        if (inRow) {
          const sw = Math.min(box.width * 0.46, 620), sh = box.height * 0.42;
          const sx = (box.width - sw) / 2 + (sw / n) * i, sy = (box.height - sh) / 2;
          motionKit.set(col, { '--sources-x': `${sx - left}px`, '--sources-y': `${sy + sh - top - h}px`, '--sources-clip': `inset(${h - sh}px ${w - sw / n}px 0px 0px)` });
        } else {
          const sw = box.width * 0.72, sh = Math.min(box.height * 0.5, n * 46);
          const sx = (box.width - sw) / 2, sy = (box.height - sh) / 2 + (sh / n) * i;
          motionKit.set(col, { '--sources-x': `${sx - left}px`, '--sources-y': `${sy - top}px`, '--sources-clip': `inset(0px ${w - sw}px ${h - sh / n}px 0px)` });
        }
      });
    });
  });

  // scene-script:note
  motionKit.scene('note', () => {
    const note = document.getElementById('note');
    const panel = note.querySelector('.note__panel');
    const phone = note.querySelector('.note__phone');
    motionKit.measure(() => {
      const w = note.offsetWidth;
      motionKit.set(note, { '--note-phone-x': `${(w / 5 - w / 2) / 2}px`, '--note-phone-scale': Math.min(1, (w / 5 - 28) / phone.offsetWidth), '--note-phone-lift': `${-panel.offsetHeight * 0.25}px` });
    });
    note.querySelectorAll('.note__part').forEach(part => {
      const block = phone.querySelector(`.note__block[data-part="${part.dataset.part}"]`);
      motionKit.track(part, 'top 62%', 'bottom 62%', progress => {
        const on = progress > 0 && progress < 1;
        part.toggleAttribute('data-on', on);
        block?.toggleAttribute('data-on', on);
      });
    });
  });

  // scene-script:makers
  motionKit.scene('makers', () => {
    const makers = document.getElementById('makers');
    const stage = makers.querySelector('.makers__stage');
    const track = makers.querySelector('.makers__track');
    motionKit.measure(() => {
      const pad = parseFloat(getComputedStyle(stage).paddingLeft) || 0, half = stage.clientWidth / 2;
      const travel = Math.max(0, track.scrollWidth - (stage.clientWidth - 2 * pad));
      motionKit.set(makers, { '--makers-travel': `${Math.round(travel)}px`, '--makers-move': `${travel}px`, '--makers-span': travel / half });
      [...track.children].forEach(card => motionKit.set(card, { '--makers-at': (card.offsetLeft + card.offsetWidth / 2 - half) / half }));
    });
  });

  // scene-script:field
  motionKit.scene('field', () => {
    const field = document.getElementById('field');
    const stage = field.querySelector('.field__stage');
    const grid = field.querySelector('.field__grid');
    const tile = grid.querySelector('[data-field-zoom]');
    const above = stage.previousElementSibling;
    motionKit.measure(() => {
      const tw = tile.offsetWidth, th = tile.offsetHeight;
      const s = Math.min(stage.clientWidth * 0.86 / tw, stage.clientHeight * 0.9 / th);
      const cx = tile.offsetLeft + tw / 2, cy = tile.offsetTop + th / 2;
      motionKit.set(field, { '--field-top': `${above.offsetTop + above.offsetHeight}px`, '--field-x': `${stage.clientWidth / 2 - grid.offsetLeft - s * cx}px`, '--field-y': `${stage.clientHeight / 2 - grid.offsetTop - s * cy}px`, '--field-s': s });
    });
  });

  // scene-script:pricing
  motionKit.scene('pricing', () => {
    const plans = document.querySelectorAll('#pricing .pricing__plan');
    motionKit.measure(() => plans.forEach(plan => motionKit.set(plan, { '--pricing-r': `${plan.offsetWidth / 2}px` })));
  });
}
