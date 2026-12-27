/* Lectópolis: al entrar a una colección desde la tienda se muestran primero solo los libros disponibles.
   El enlace del HTML queda limpio para los buscadores; el filtro se agrega al hacer clic. */
(() => {
  'use strict';
  const FILTER = 'filter.v.availability';

  const addAvailability = event => {
    const link = event.target.closest && event.target.closest('a[href]');
    if (!link || link.hasAttribute('data-lp-all') || link.closest('facet-remove')) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || !/\/collections\/[^/]+\/?$/.test(url.pathname)) return;
    // Dentro de la misma colección (páginas, filtros) se respeta lo que eligió la persona.
    if (link.closest('#MainContent') && url.pathname === location.pathname) return;
    if (url.searchParams.has(FILTER)) return;
    url.searchParams.set(FILTER, '1');
    link.href = url.href;
  };
  document.addEventListener('click', addAvailability, true);
  document.addEventListener('auxclick', addAvailability, true);

  // Cierra el menú de categorías al tocar fuera (Safari no siempre mueve el foco).
  document.addEventListener('click', event => {
    const menu = document.querySelector('.lp-categories');
    if (menu && menu.querySelector('details[open]') && !menu.contains(event.target)) menu.close();
  });
})();
