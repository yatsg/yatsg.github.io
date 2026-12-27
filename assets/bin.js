// Click the trash can: the lid jumps and some trash flies out.
const bin = document.querySelector('.bin');
const toss = bin.querySelector('.bin-toss');
const lid = bin.querySelector('.bin-lid');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const scraps = ['404', ';', '{ }', '!=', '</>', 'NaN', 'TODO'];
let calm;

function scrap(k) {
  const outer = document.createElement('span');
  const inner = document.createElement(k % 3 ? 'b' : 'img');
  if (k % 3) inner.textContent = scraps[Math.floor(Math.random() * scraps.length)];
  else Object.assign(inner, { src: toss.dataset.wrap, alt: '' });
  outer.append(inner);
  toss.append(outer);
  const size = bin.offsetWidth;
  const across = (Math.random() - 0.5) * size * 2.6;
  const up = size * (0.55 + Math.random() * 0.45);
  const turn = (Math.random() - 0.5) * 900;
  const time = 1500 + Math.random() * 500;
  outer.animate([{ transform: 'none' }, { transform: `translateX(${across}px)` }], { duration: time, fill: 'both' });
  inner.animate([
    { transform: 'translateY(0)', easing: 'cubic-bezier(.2,.7,.4,1)' },
    { transform: `translateY(${-up}px) rotate(${turn * 0.4}deg)`, offset: 0.4, easing: 'cubic-bezier(.6,0,.9,.4)' },
    { transform: `translateY(${size * 1.4}px) rotate(${turn}deg)` },
  ], { duration: time, fill: 'both' }).onfinish = () => outer.remove();
}

bin.addEventListener('click', () => {
  bin.classList.add('is-happy');
  clearTimeout(calm);
  calm = setTimeout(() => bin.classList.remove('is-happy'), 1400);
  if (still.matches || toss.childElementCount > 40) return;
  lid.animate([
    { transform: 'rotate(-11deg)' },
    { transform: 'translateY(-45%) rotate(9deg)', offset: 0.35, easing: 'cubic-bezier(.5,0,.8,.4)' },
    { transform: 'rotate(-11deg)' },
  ], { duration: 620, easing: 'cubic-bezier(.2,.8,.3,1)' });
  for (let k = 0; k < 9; k++) scrap(k);
});
