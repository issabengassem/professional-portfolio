const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));
let destination = location.hash;

function highlightSection() {
  const atBottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const target = links.findIndex(link => link.hash === destination);
  let index = sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .25);
  if (atBottom) {
    // The last sections can share a scroll position on tall screens.
    index = target >= 0 && sections[target].getBoundingClientRect().top >= 0
      ? target : sections.length - 1;
  } else if (window.scrollY && target >= 0 && target !== index) {
    destination = '';
  }
  index = Math.max(0, index);
  if (links[index].hasAttribute('aria-current')) return;
  links.forEach(link => link.removeAttribute('aria-current'));
  links[index].setAttribute('aria-current', 'location');
}

window.addEventListener('hashchange', () => {
  destination = location.hash;
  highlightSection();
});
links.forEach(link => link.addEventListener('click', () => {
  destination = link.hash;
}));
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
window.addEventListener('load', highlightSection);
highlightSection();

// Keep the full keyboard focus ring visible near viewport edges.
document.addEventListener('focusin', ({ target }) => {
  if (target.matches('a:focus-visible, summary:focus-visible')) {
    target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
});
