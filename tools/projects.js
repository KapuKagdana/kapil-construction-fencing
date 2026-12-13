'use strict';

// Project posts shown in the homepage colour gallery. A post appears here
// automatically when its entry in guides.js has a colour and suburb.
const GUIDES = require('./guides');

module.exports = GUIDES
  .filter((guide) => guide.colour && guide.suburb)
  .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
  .map((guide) => ({
    colour: guide.colour,
    slug: guide.slug,
    title: guide.title,
    suburb: guide.suburb,
    image: guide.image,
    alt: guide.imageAlt || guide.title
  }));
