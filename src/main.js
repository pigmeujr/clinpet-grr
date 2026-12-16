import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@fontsource/caveat/600.css';

import './styles/base.css';
import './styles/sections.css';
import './styles/fx.css';

import { initHeader } from './ui/header.js';
import { initContacts } from './ui/contacts.js';
import { initReveal } from './fx/reveal.js';
import { initSplitWords } from './fx/splitWords.js';
import { initRotator } from './fx/rotator.js';
import { initOdometer } from './fx/odometer.js';
import { initGlow } from './fx/glow.js';
import { initElastic } from './fx/elastic.js';
import { initPawParticles } from './fx/pawParticles.js';
import { initGalleryFilter } from './fx/galleryFilter.js';
import { initServiceModal } from './fx/serviceModal.js';
import { initDrag } from './fx/drag.js';
import { initConfetti } from './fx/confetti.js';
import { initTilt } from './fx/tilt.js';
import { initSurgeries } from './fx/surgeries.js';

const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouseFino = window.matchMedia('(pointer: fine)').matches;

initHeader();
initContacts();
initSplitWords();
initReveal();
initOdometer();
initGlow();
initGalleryFilter();
initServiceModal();
initSurgeries();
initDrag();
initConfetti();

if (!menosMovimento) {
  initRotator();
  initElastic();
  initPawParticles();
  if (mouseFino) {
    initTilt();
  }
}
