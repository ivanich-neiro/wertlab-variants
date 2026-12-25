// ВЕРТ ЛАБ wordmark, drawn after the sign on the building: thick rounded letters with a visible side,
// then three separate plates. Pure strokes, so no font is needed anywhere it is used.
const W = { // cap height 60, stroke 13, centre lines 6.5 / 30 / 53.5
  В: 'M6.5 6.5V53.5H32A11.75 11.75 0 0 0 32 30H6.5M29 30A11.75 11.75 0 0 0 29 6.5H6.5',
  Е: 'M46.5 6.5H6.5V53.5H46.5M6.5 30H42',
  Р: 'M6.5 53.5V6.5H31A14 14 0 0 1 31 34.5H6.5',
  Т: 'M6.5 6.5H50.5M28.5 6.5V53.5',
};
const X = { В: 0, Е: 60, Р: 121, Т: 180 };
const L = { // inside a 62x84 plate
  Л: 'M10.5 67 31 19 51.5 67',
  А: 'M10.5 67 31 19 51.5 67M18 53.5H44',
  Б: 'M47 20.5H15.5V63.5H34A12 12 0 0 0 34 39.5H15.5',
};
export const LOGO = { w: 452, h: 84 };
const PX = [248, 319, 390];
const letters = Object.keys(W).map(k => `<path transform="translate(${X[k]} 9)" d="${W[k]}"/>`).join('');
const plates = PX.map(x => `<rect x="${x + 1}" y="1" width="60" height="82" rx="6"/>`).join('');
const inner = Object.keys(L).map((k, i) => `<path transform="translate(${PX[i]} 0)" d="${L[k]}"/>`).join('');

export function logoSvg({ cls = 'wordmark', face = '#fff', side = '#34343b', plate = '#000', edge = '#6b6b75', plateSide = '#a9a9b4', attrs = 'role="img" aria-label="ВертЛаб"' } = {}) {
  const g = (d, c, w, dy) => `<g transform="translate(0 ${dy})" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LOGO.w} ${LOGO.h}" class="${cls}" ${attrs}>${[7, 5, 3, 1.5].map(y => g(letters, side, 13, y)).join('')}${g(letters, face, 13, 0)}<g fill="${plate}" stroke="${edge}" stroke-width="2">${plates}</g>${[4, 2].map(y => g(inner, plateSide, 9.5, y)).join('')}${g(inner, face, 9.5, 0)}</svg>`;
}
// Square app icon: the first letter of the sign on a plate
export const iconSvg = () => {
  const p = (c, y) => `<path transform="translate(0 ${y})" d="${W.В}" stroke="${c}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#000"/><g transform="translate(14.2 9.6) scale(.68)" fill="none" stroke-width="13" stroke-linecap="round" stroke-linejoin="round">${[7, 5, 3, 1.5].map(y => p('#4a4a53', y)).join('')}${p('#fff', 0)}</g></svg>`;
};
