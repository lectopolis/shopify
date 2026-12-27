/* Lectópolis: interacciones del tema (estantería, libreras, paso entre páginas, carrito y ficha). */
(() => {
  'use strict';
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* Estantería: el primer toque saca el libro; el segundo abre su ficha. */
  class Shelf extends HTMLElement {
    connectedCallback() {
      if (this.ready) return;
      this.ready = true;
      this.row = this.querySelector('.lt-shelf__row');
      this.label = this.querySelector('[data-lt-label]');
      this.books = [...this.querySelectorAll('.lt-book')];
      this.classList.add('is-ready');
      this.row.addEventListener('click', event => {
        const link = event.target.closest('[data-lt-book]');
        // detail 0: Intro o lector de pantalla. Con teclas especiales se respeta la pestaña nueva.
        if (!link || event.detail === 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
        const book = link.closest('.lt-book');
        if (book.classList.contains('is-open')) return;
        event.preventDefault();
        this.open(book);
      });
      this.row.addEventListener('focusin', event => {
        if (event.target.matches('[data-lt-book]:focus-visible')) this.open(event.target.closest('.lt-book'));
      });
      this.row.addEventListener('keydown', event => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        const at = this.books.indexOf(event.target.closest('.lt-book'));
        if (!step || at < 0) return;
        event.preventDefault();
        this.books[(at + step + this.books.length) % this.books.length].querySelector('a').focus();
      });
      const first = this.books[Math.min(2, this.books.length - 1)];
      const start = () => this.open(first, false);
      calm.matches ? start() : setTimeout(start, 900);
      this.onResize = () => this.place();
      addEventListener('resize', this.onResize, { passive: true });
    }
    disconnectedCallback() { removeEventListener('resize', this.onResize); }

    open(book, scroll = true) {
      if (!book || book.classList.contains('is-open')) return;
      this.books.forEach(item => item.classList.toggle('is-open', item === book));
      this.current = book;
      this.label.replaceChildren(book.querySelector('template').content.cloneNode(true));
      this.label.hidden = false;
      this.label.classList.remove('is-new');
      void this.label.offsetWidth;
      this.label.classList.add('is-new');
      this.place();
      if (scroll && this.row.scrollWidth > this.row.clientWidth) {
        const { left, width } = this.target(book);
        this.row.scrollTo({ left: left - (this.row.clientWidth - width) / 2, behavior: calm.matches ? 'auto' : 'smooth' });
      }
    }
    /* Posición final del libro abierto, sin esperar a que termine la transición. */
    target(book) {
      const css = getComputedStyle(book);
      const gap = parseFloat(getComputedStyle(this.row).columnGap) || 0;
      const at = this.books.indexOf(book);
      const spine = item => parseFloat(getComputedStyle(item).getPropertyValue('--s')) * (parseFloat(css.getPropertyValue('--k')) || 1);
      let left = parseFloat(getComputedStyle(this.row).paddingLeft);
      for (let i = 0; i < at; i++) left += spine(this.books[i]) + gap;
      return { left, width: spine(book) * 0.24 + book.querySelector('.lt-book__cover').offsetWidth * 0.97 };
    }
    place() {
      if (!this.current) return;
      const { left, width } = this.target(this.current);
      const max = this.label.parentElement.clientWidth - this.label.offsetWidth - 16;
      this.label.style.setProperty('--x', `${Math.max(0, Math.min(max, left + width / 2 - this.label.offsetWidth / 2))}px`);
    }
  }
  customElements.define('lt-shelf', Shelf);

  /* Libreras: la frase completada se convierte en el mensaje de WhatsApp. */
  class Ask extends HTMLElement {
    connectedCallback() {
      this.addEventListener('change', () => this.update());
      this.update();
    }
    update() {
      const text = name => this.querySelector(`[data-lt-${name}]`).selectedOptions[0].textContent.trim();
      const link = this.querySelector('[data-lt-whatsapp]');
      link.href = link.dataset.base + encodeURIComponent(`Hola. Busco ${text('who')}. Me gustaría ${text('genre')}. Lo quiero ${text('state')}. ¿Qué me recomiendan?`);
    }
  }
  customElements.define('lt-ask', Ask);

  /* La portada que se toca viaja hasta la ficha del libro (navegadores con View Transitions). */
  document.addEventListener('click', event => {
    if (event.defaultPrevented || calm.matches) return;
    const link = event.target.closest && event.target.closest('a[href*="/products/"]');
    const box = link && link.closest('.product-card-wrapper, .lpe-book, .lt-book, .lt-shelf__stage');
    if (!box) return;
    const cover = box.matches('.lt-shelf__stage') ? box.querySelector('.is-open .lt-book__cover img') : box.querySelector('.card__media img, .lpe-cover img, .lt-book__cover img');
    if (!cover) return;
    document.querySelectorAll('[data-lt-travel]').forEach(clearTravel);
    cover.dataset.ltTravel = '';
    cover.style.viewTransitionName = 'lt-cover';
  });
  const clearTravel = img => { img.style.viewTransitionName = ''; delete img.dataset.ltTravel; };
  addEventListener('pageshow', () => document.querySelectorAll('[data-lt-travel]').forEach(clearTravel));

  /* Al agregar, la portada vuela al carrito. */
  document.addEventListener('submit', event => {
    if (calm.matches || !event.target.matches('form[action*="/cart/add"]')) return;
    const from = event.target.closest('.product-card-wrapper, product-info');
    const cover = from && from.querySelector('.card__media img, .product__media-item.is-active img, .product__media img');
    const bag = document.getElementById('cart-icon-bubble');
    if (!cover || !bag || !cover.animate) return;
    const a = cover.getBoundingClientRect(), b = bag.getBoundingClientRect();
    if (!a.width || a.bottom < 0) return;
    const ghost = cover.cloneNode();
    ghost.removeAttribute('id');
    ghost.alt = '';
    ghost.className = 'lt-ghost';
    ghost.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(ghost);
    const x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height / 2 - a.top - a.height / 2;
    ghost.animate([
      { transform: 'none', opacity: 1 },
      { transform: `translate(${x * 0.45}px,${y * 0.45 - 60}px) scale(.45) rotate(-8deg)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${x}px,${y}px) scale(.06)`, opacity: 0.4 }
    ], { duration: 650, easing: 'cubic-bezier(.5,0,.2,1)' }).finished.catch(() => {}).then(() => {
      ghost.remove();
      bag.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 280 });
    });
  });

  /* Ficha: la portada se inclina con el puntero y en el celular el botón de compra no se pierde. */
  const page = document.querySelector('.lp-book-page');
  if (page) {
    const media = page.querySelector('.product__media-wrapper');
    if (media && matchMedia('(hover: hover) and (pointer: fine)').matches && !calm.matches) {
      media.addEventListener('pointermove', event => {
        const r = media.getBoundingClientRect();
        media.style.setProperty('--ry', `${((event.clientX - r.left) / r.width - 0.5) * 16}deg`);
        media.style.setProperty('--rx', `${((event.clientY - r.top) / r.height - 0.5) * -8}deg`);
      });
      media.addEventListener('pointerleave', () => { media.style.removeProperty('--ry'); media.style.removeProperty('--rx'); });
    }
    const bar = document.querySelector('[data-lt-buybar]');
    const actions = page.querySelector('.product-form__buttons');
    if (bar && actions && 'IntersectionObserver' in window) {
      const main = () => page.querySelector('.product-form__submit');
      const button = bar.querySelector('button');
      const sync = () => {
        const price = page.querySelector('.price--on-sale .price-item--sale, .price .price-item--regular');
        if (price) bar.querySelector('[data-lt-price]').textContent = price.textContent.trim();
        button.disabled = !main() || main().disabled;
        button.textContent = main() ? main().querySelector('span')?.textContent.trim() || main().textContent.trim() : '';
      };
      button.addEventListener('click', () => main() && main().click());
      new IntersectionObserver(([entry]) => {
        const show = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        if (show) sync();
        bar.classList.toggle('is-on', show);
        bar.inert = !show;
      }).observe(actions);
    }
  }
})();
