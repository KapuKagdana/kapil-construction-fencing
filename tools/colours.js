'use strict';

// Colorbond colours listed on the Colorbond fencing service page and colour
// guide. Night Sky is intentionally omitted because the supplied range marks
// it as post-and-rails only.
const STANDARD_COLOURS = [
  { name: 'Surfmist', swatch: '#e7e1d5' },
  { name: 'Domain', swatch: '#c5b39e' },
  { name: 'Paperbark', swatch: '#d0c4ae' },
  { name: 'Evening Haze', swatch: '#cfc8b8' },
  { name: 'Shale Grey', swatch: '#b9bdb6' },
  { name: 'Riversand', swatch: '#c8b79f' },
  { name: 'Pale Eucalypt', swatch: '#adb9a4' },
  { name: 'Wilderness', swatch: '#8d9b86' },
  { name: 'Jasper', swatch: '#726e65' },
  { name: 'Basalt', swatch: '#606361' },
  { name: 'Ironstone', swatch: '#4c5152' },
  { name: 'Woodland Grey', swatch: '#4f544e' }
];

const EXTENDED_COLOURS = [
  { name: 'Dune', swatch: '#b8ab99' },
  { name: 'Wallaby', swatch: '#928b7e' },
  { name: 'Windspray', swatch: '#bdc5c3' },
  { name: 'Deep Ocean', swatch: '#31536a' },
  { name: 'Manor Red', swatch: '#733c36' },
  { name: 'Monument', swatch: '#3d4042' },
  { name: 'Bushland', swatch: '#74735f' },
  { name: 'Cottage Green', swatch: '#425a4a' },
  { name: 'Harvest', swatch: '#b38d5f' }
];

function colourSwatchList(colours) {
  const items = colours.map((colour) => (
    `    <li class="colour-swatch-card"><span class="colour-swatch" style="--swatch: ${colour.swatch}" aria-hidden="true"></span><span class="colour-name">${colour.name}<sup>&reg;</sup></span></li>`
  )).join('\n');

  return `<ul class="colour-grid">\n${items}\n  </ul>`;
}

function colourRangeSection() {
  return `<h2>Colorbond colour range</h2>
<p>Colorbond colours are grouped into a standard range and an extended range. Colours can vary by profile and component, so confirm current availability at the measure and quote.</p>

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
