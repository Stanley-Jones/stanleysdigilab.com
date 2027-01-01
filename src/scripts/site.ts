// Menu
const menu = document.querySelector<HTMLDialogElement>('#menu');
if (menu) {
  document.querySelector('[data-menu-open]')?.addEventListener('click', () => menu.showModal());
  menu.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a, [data-menu-close]')) menu.close();
  });
  // A dialog left open would cover the desktop header after rotation.
  matchMedia('(min-width: 960px)').addEventListener('change', (e) => e.matches && menu.open && menu.close());
}

// The language links keep the fragment, when the page has one
const keepHash = () => {
  const id = location.hash.slice(1);
  const hash = id && document.getElementById(id) ? '#' + id : '';
  document.querySelectorAll<HTMLAnchorElement>('a[data-lang]').forEach((a) => (a.hash = hash));
};
addEventListener('hashchange', keepHash);
keepHash();

// Copy the address. Without clipboard access the address is selected instead.
const copy = document.querySelector<HTMLButtonElement>('[data-copy]');
if (copy) {
  const email = document.querySelector<HTMLElement>('[data-email]')!;
  const status = copy.nextElementSibling!;
  const label = copy.textContent!;
  let timer = 0;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent!);
    } catch {
      getSelection()?.selectAllChildren(email);
      return;
    }
    copy.textContent = status.textContent = copy.dataset.done!;
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      copy.textContent = label;
      status.textContent = '';
    }, 2000);
  });
}

// The light table
const study = document.querySelector<HTMLElement>('[data-study]');
if (study) {
  const stage = study.querySelector<HTMLElement>('[data-stage]')!;
  const answer = study.querySelector<HTMLElement>('[data-answer]')!;
  const buttons = [...study.querySelectorAll<HTMLButtonElement>('button[data-src]')];
  let request = 0;
  const choose = async (b: HTMLButtonElement) => {
    const mine = ++request;
    buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const d = b.dataset;
    const img = new Image(Number(d.w), Number(d.h));
    img.alt = d.alt!;
    img.src = d.src!;
    await img.decode().catch(() => {});
    if (mine !== request) return; // a later choice wins
    answer.textContent = d.text!;
    const old = [...stage.children] as HTMLElement[];
    old.forEach((o) => o.setAttribute('aria-hidden', 'true'));
    stage.append(img);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const time = { duration: 320, easing: 'ease', fill: 'forwards' } as const;
      old.forEach((o) => o.animate({ opacity: 0 }, time));
      await img.animate({ opacity: [0, 1] }, time).finished.catch(() => {});
    }
    old.forEach((o) => o.remove());
  };
  buttons.forEach((b) => b.addEventListener('click', () => b.getAttribute('aria-pressed') === 'true' || choose(b)));
}
