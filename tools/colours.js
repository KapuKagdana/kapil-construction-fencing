'use strict';

// Colorbond colours listed on the Colorbond fencing service page and colour
// guide. Night Sky is intentionally omitted. Swatch values follow BlueScope /
// Colorbond published digital colour values.
const STANDARD_COLOURS = [
  { name: 'Surfmist', swatch: '#e4e2d5' },
  { name: 'Domain', swatch: '#e8dbae' },
  { name: 'Paperbark', swatch: '#cabfa4' },
  { name: 'Shale Grey', swatch: '#bdbfba' },
  { name: 'Harvest', swatch: '#cab38b' },
  { name: 'Pale Eucalypt', swatch: '#7c846a' },
  { name: 'Woodland Grey', swatch: '#4b4c46' },
  { name: 'Cottage Green', swatch: '#304c3c' },
  { name: 'Monument', swatch: '#323233' }
];

const EXTENDED_COLOURS = [
  { name: 'Dune', swatch: '#b1ada3' },
  { name: 'Wallaby', swatch: '#7f7c78' },
  { name: 'Windspray', swatch: '#888b8a' },
  { name: 'Bushland', swatch: '#848377' },
  { name: 'Evening Haze', swatch: '#c5c2aa' },
  { name: 'Riversand', swatch: '#9d8d76' },
  { name: 'Wilderness', swatch: '#64715e' },
  { name: 'Jasper', swatch: '#6c6153' },
  { name: 'Basalt', swatch: '#6d6c6e' },
  { name: 'Ironstone', swatch: '#3e434c' },
  { name: 'Deep Ocean', swatch: '#364152' },
  { name: 'Manor Red', swatch: '#5e1d0e' }
];

function colourSwatchList(colours) {
  const items = colours.map((colour) => (
    `    <li class="colour-swatch-card"><span class="colour-swatch" style="--swatch: ${colour.swatch}" aria-hidden="true"></span><span class="colour-name">${colour.name}<sup>&reg;</sup></span></li>`
  )).join('\n');

  return `<ul class="colour-grid">\n${items}\n  </ul>`;
}

function colourRangeSection({ intro = '' } = {}) {
  return `<h2>Colorbond colour range</h2>
${intro ? `<p>${intro}</p>\n` : ''}<p>Colorbond colours are grouped into a standard range and an extended range. Colours can vary by profile and component, so confirm current availability at the measure and quote.</p>

<h3>Standard colour range</h3>
${colourSwatchList(STANDARD_COLOURS)}

<h3>Extended colour range</h3>
${colourSwatchList(EXTENDED_COLOURS)}

<p class="colour-note">Swatches are a screen guide only. Check a physical sample against your roof, brick and paving before ordering. Colorbond&reg; is a registered trademark of BlueScope Steel Limited.</p>`;
}

module.exports = {
  STANDARD_COLOURS,
  EXTENDED_COLOURS,
  colourSwatchList,
  colourRangeSection
};
