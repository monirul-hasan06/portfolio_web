'use strict';

const projects = [
  {
    id: 'blink-chat',
    title: 'Blink Chat',
    monogram: 'BL',
    year: '2026',
    category: ['featured', 'fullstack'],
    type: 'Private messaging PWA',
    status: 'Live',
    accent: '#8b5cf6',
    summary: 'A private, mobile-first messaging app built around simple chat flows, disappearing messages, notification support, and persistent sign-in.',
    tech: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'PWA'],
    features: [
      'Username and PIN authentication without email or phone sign-in.',
      'Direct and group chat with reply, delete, block, presence, typing, and last-seen behavior.',
      'Web Push notifications, installable PWA support, light/dark themes, and 24-hour post-view expiry.'
    ],
    github: 'https://github.com/monirul-hasan06/blink-chat',
    live: 'https://blink-texting.vercel.app',
    preview: 'assets/images/previews/preview-frame.svg'
  },
  {
    id: 'metalix',
    title: 'Metalix Commerce',
    monogram: 'MX',
    year: '2026',
    category: ['featured', 'frontend'],
    type: 'Mobile-first storefront',
    status: 'Live',
    accent: '#f97316',
    summary: 'A modern T-shirt storefront with typed product data, cart state, validated order flows, and responsive shopping interactions.',
    tech: ['Next.js', 'TypeScript', 'Tailwind', 'Zustand', 'Zod'],
    features: [
      'Product browsing and a mobile-first storefront experience.',
      'Zustand state management with React Hook Form and Zod validation.',
      'Order validation and configuration for WhatsApp, bKash, and Nagad contact flows.'
    ],
    github: 'https://github.com/monirul-hasan06/metalix',
    live: 'https://metalix-shop.vercel.app',
    preview: 'assets/images/previews/preview-frame.svg'
  },
  {
    id: 'elevated-library',
    title: 'Elevated Library',
    monogram: 'EL',
    year: '2026',
    category: ['featured', 'fullstack'],
    type: 'Digital product platform',
    status: 'Live',
    accent: '#06b6d4',
    summary: 'A PDF-selling platform with manual payments, guest and account checkout, admin tools, private files, and bilingual UI support.',
    tech: ['Next.js', 'Supabase', 'Cloudflare R2', 'Resend', 'TypeScript'],
    features: [
      'Public catalog, categories, product pages, FAQ, notifications, and coming-soon flows.',
      'Guest and signed-in checkout with bKash/Nagad order submission.',
      'Admin management, Supabase RLS, private R2 downloads, email delivery, and light/dark mode.'
    ],
    github: 'https://github.com/monirul-hasan06/elevated-library',
    live: 'https://elevated-library.vercel.app',
    preview: 'assets/images/previews/preview-frame.svg'
  },
  {
    id: 'bubt-blood-bank',
    title: 'BUBT Blood Bank',
    monogram: 'BB',
    year: '2026',
    category: ['featured', 'fullstack'],
    type: 'Community blood platform',
    status: 'Live',
    accent: '#ef4444',
    summary: 'A responsive blood-bank application designed to connect donors, blood requests, and community information in one place.',
    tech: ['React', 'TypeScript', 'Supabase', 'Tailwind', 'Vite'],
    features: [
      'Donor and blood-request workflows for a university community.',
      'Supabase-backed data and authentication structure.',
      'Responsive React interface deployed on Vercel.'
    ],
    github: 'https://github.com/monirul-hasan06/bubt-blood-bank',
    live: 'https://bubt-blood-bank.vercel.app',
    preview: 'assets/images/previews/preview-frame.svg'
  },
  {
    id: 'public-wall',
    title: 'Public Wall',
    monogram: 'PW',
    year: '2026',
    category: ['fullstack'],
    type: 'Community publishing app',
    status: 'Source',
    accent: '#eab308',
    summary: 'A public community writing app where content is posted, browsed, and shared through a responsive TypeScript-driven interface.',
    tech: ['React', 'TypeScript', 'Supabase', 'Vite', 'Tailwind'],
    features: [
      'Public wall experience for posting and reading community content.',
      'Supabase schema and application data integration.',
      'A responsive, deployed TypeScript interface.'
    ],
    github: 'https://github.com/monirul-hasan06/public-wall',
    live: ''
  },
  {
    id: 'cloudgallery',
    title: 'CloudGallery',
    monogram: 'CG',
    year: '2026',
    category: ['fullstack'],
    type: 'Gallery application',
    status: 'Source',
    accent: '#3b82f6',
    summary: 'A split frontend-and-backend gallery project for organizing and presenting visual content through a web interface.',
    tech: ['JavaScript', 'CSS', 'HTML', 'Frontend', 'Backend'],
    features: [
      'Separate frontend and backend project structure.',
      'Responsive gallery presentation and browser interactions.',
      'Deployed web application with a public source repository.'
    ],
    github: 'https://github.com/monirul-hasan06/cloudgallery',
    live: ''
  },
  {
    id: 'msn-bangla-learn',
    title: 'MSN Bangla Learn',
    monogram: 'MS',
    year: '2026',
    category: ['fullstack'],
    type: 'Learning platform',
    status: 'Source',
    accent: '#10b981',
    summary: 'A Bangla-focused learning application built with TypeScript, Supabase, reusable components, and a modern Vite workflow.',
    tech: ['TypeScript', 'Supabase', 'React', 'Vite', 'PL/pgSQL'],
    features: [
      'Content-oriented learning interface with reusable React components.',
      'Supabase-backed application data and database logic.',
      'Production deployment with a TypeScript-first codebase.'
    ],
    github: 'https://github.com/monirul-hasan06/msn-bangla-learn',
    live: ''
  },
  {
    id: 'pdf-shop',
    title: 'PDF Shop',
    monogram: 'PS',
    year: '2026',
    category: ['fullstack'],
    type: 'PDF marketplace',
    status: 'Source',
    accent: '#ec4899',
    summary: 'A buyer, seller, and admin marketplace for PDF books with manual payment verification and controlled downloads.',
    tech: ['Next.js', 'TypeScript', 'Express', 'MongoDB', 'Node.js'],
    features: [
      'Buyer, seller, and admin authentication roles.',
      'Manual bKash, Nagad, and Rocket payment submission with admin verification.',
      'Seller upload dashboard and PDF access after approval.'
    ],
    github: 'https://github.com/monirul-hasan06/pdf-shop',
    live: ''
  },
  {
    id: 'salami-hunters',
    title: 'Salami Hunters',
    monogram: 'SH',
    year: '2026',
    category: ['fullstack', 'game'],
    type: 'Eid mini-game platform',
    status: 'Source',
    accent: '#f59e0b',
    summary: 'A transparent Eid Salami mini-game platform with server-checked reward limits and a Supabase data model.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind', 'API routes'],
    features: [
      'Fair, visible reward caps without hidden payout manipulation.',
      'Server-side reward calculation and allowance checks.',
      'Supabase schema, seed data, and Vercel-ready deployment structure.'
    ],
    github: 'https://github.com/monirul-hasan06/salami-hunters',
    live: ''
  },
  {
    id: 'football-penalty-game',
    title: 'Football Penalty Game',
    monogram: 'FG',
    year: '2026',
    category: ['frontend', 'game'],
    type: 'Browser game',
    status: 'Source',
    accent: '#22c55e',
    summary: 'A lightweight football penalty game built for the browser with JavaScript, CSS animations, and a simple game loop.',
    tech: ['JavaScript', 'CSS', 'HTML', 'Game UI'],
    features: [
      'Browser-based penalty interaction and score feedback.',
      'CSS-driven visual presentation with JavaScript game behavior.',
      'Small, focused project structure for quick play.'
    ],
    github: 'https://github.com/monirul-hasan06/football-penalty-game',
    live: ''
  },
  {
    id: 'kodom',
    title: 'Kodom',
    monogram: 'KD',
    year: '2026',
    category: ['frontend'],
    type: 'JavaScript web project',
    status: 'Source',
    accent: '#14b8a6',
    summary: 'A JavaScript application from the current project collection, included as part of the portfolio’s broader frontend work.',
    tech: ['JavaScript', 'Frontend', 'Responsive UI'],
    features: [
      'JavaScript-focused application logic.',
      'Responsive browser interface.',
      'Public source for code review and iteration.'
    ],
    github: 'https://github.com/monirul-hasan06/kodom',
    live: ''
  },
  {
    id: 'cr-ke-bachao',
    title: 'CR Ke Bachao',
    monogram: 'CR',
    year: '2026',
    category: ['frontend', 'game'],
    type: 'Interactive web project',
    status: 'Source',
    accent: '#f43f5e',
    summary: 'A JavaScript-based interactive project built as a focused browser experience.',
    tech: ['JavaScript', 'CSS', 'HTML'],
    features: [
      'Interactive browser behavior written in JavaScript.',
      'Compact frontend structure and visual feedback.',
      'Public repository for continued improvement.'
    ],
    github: 'https://github.com/monirul-hasan06/cr-ke-bachao',
    live: ''
  },
  {
    id: 'g3-architect',
    title: 'G3 Architect',
    monogram: 'G3',
    year: '2026',
    category: ['frontend'],
    type: 'Responsive landing page',
    status: 'Source',
    accent: '#0ea5e9',
    summary: 'A frontend architecture landing page used to practice structured sections, responsive design, and visual hierarchy.',
    tech: ['JavaScript', 'HTML', 'CSS', 'Responsive design'],
    features: [
      'Multi-section marketing layout.',
      'Responsive typography and grid practice.',
      'Clean static frontend implementation.'
    ],
    github: 'https://github.com/monirul-hasan06/G3-Architect',
    live: ''
  },
  {
    id: 'article-desk',
    title: 'Article Desk',
    monogram: 'AD',
    year: '2026',
    category: ['frontend'],
    type: 'Content interface',
    status: 'Source',
    accent: '#a855f7',
    summary: 'A content-oriented HTML project for presenting articles in a clear, structured browser layout.',
    tech: ['HTML', 'CSS', 'Content design'],
    features: [
      'Article-centered content hierarchy.',
      'Simple, readable page structure.',
      'Static implementation suitable for lightweight hosting.'
    ],
    github: 'https://github.com/monirul-hasan06/article-desk',
    live: ''
  },
  {
    id: 'task-manager',
    title: 'Task Manager',
    monogram: 'TM',
    year: '2026',
    category: ['frontend'],
    type: 'Productivity app',
    status: 'Source',
    accent: '#6366f1',
    summary: 'A compact task-management project for organizing daily work and practicing browser application state.',
    tech: ['JavaScript', 'Task UI', 'Browser storage'],
    features: [
      'Create and organize everyday tasks.',
      'Simple productivity-focused browser interface.',
      'JavaScript state and interaction practice.'
    ],
    github: 'https://github.com/monirul-hasan06/task-manager',
    live: ''
  },
  {
    id: 'portfolio-web',
    title: 'Portfolio Web',
    monogram: 'MW',
    year: '2026',
    category: ['frontend'],
    type: 'Personal portfolio',
    status: 'Live',
    accent: '#8b5cf6',
    summary: 'A responsive, theme-aware portfolio that presents projects, contact links, and downloadable CV content in a clean static experience.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PWA', 'Accessibility'],
    features: [
      'Light and dark themes with saved preference.',
      'Responsive navigation, project filters, search, and detail dialogs.',
      'Optimized images, metadata, CV download, and static Vercel deployment.'
    ],
    github: 'https://github.com/monirul-hasan06/portfolio_web',
    live: 'https://me-at-portfolio-web.vercel.app'
  }
];

const galleryPhotos = [
  {
    id: 'rangpur',
    src: 'assets/images/gallery-rangpur.webp',
    width: 1152,
    height: 1536,
    eyebrow: 'Rangpur',
    title: 'Railway Station',
    alt: 'Monirul Hasan Mithu at Rangpur Railway Station',
    tall: true
  },
  {
    id: 'museum',
    src: 'assets/images/gallery-museum.webp',
    width: 1200,
    height: 1144,
    eyebrow: 'Parbatipur, Dinajpur',
    title: 'CPSC, BUSMS',
    alt: 'Monirul Hasan Mithu at CPSC, BUSMS in Parbatipur, Dinajpur'
  },
  {
    id: 'campus',
    src: 'assets/images/gallery-campus.webp',
    width: 1600,
    height: 869,
    eyebrow: 'Rangpur Medical College',
    title: 'With Starry Night Painting',
    alt: 'Monirul Hasan Mithu in front of a large painted mural'
  }
];

const root = document.documentElement;
const header = document.getElementById('site-header');
const themeButton = document.querySelector('.theme-toggle');
const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const grid = document.getElementById('projects-grid');
const featuredStrip = document.getElementById('featured-strip');
const resultCount = document.getElementById('project-result-count');
const showAllButton = document.getElementById('show-all-projects');
const searchInput = document.getElementById('project-search');
const filterButtons = [...document.querySelectorAll('.filter-button')];
const projectDialog = document.getElementById('project-dialog');
const dialogContent = document.getElementById('dialog-content');
const dialogClose = projectDialog?.querySelector('.dialog-close');
const galleryGrid = document.getElementById('gallery-grid');
const photoDialog = document.getElementById('photo-dialog');
const photoDialogClose = photoDialog?.querySelector('.photo-dialog-close');
const photoDialogPrev = document.getElementById('photo-dialog-prev');
const photoDialogNext = document.getElementById('photo-dialog-next');
const photoDialogImage = document.getElementById('photo-dialog-image');
const photoDialogEyebrow = document.getElementById('photo-dialog-eyebrow');
const photoDialogTitle = document.getElementById('photo-dialog-title');
const photoDialogDownload = document.getElementById('photo-dialog-download');
const backToTop = document.querySelector('.back-to-top');

let currentGalleryIndex = 0;
let galleryLastTrigger = null;

let activeFilter = 'all';
let expanded = false;

function setTheme(theme, persist = true) {
  if (!root) return;
  root.dataset.theme = theme;
  if (persist) {
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch (error) {
      // Ignore storage issues in restricted or private environments.
    }
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#f7f7fb' : '#0b1020');
  if (themeButton) {
    themeButton.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    themeButton.classList.remove('icon-rotate');
    void themeButton.offsetWidth;
    themeButton.classList.add('icon-rotate');
    window.setTimeout(() => themeButton.classList.remove('icon-rotate'), 480);
  }
}

setTheme(root.dataset.theme || 'dark', false);

const systemTheme = window.matchMedia('(prefers-color-scheme: light)');
systemTheme.addEventListener?.('change', (event) => {
  try {
    if (!localStorage.getItem('portfolio-theme')) setTheme(event.matches ? 'light' : 'dark', false);
  } catch (error) {
    setTheme(event.matches ? 'light' : 'dark', false);
  }
});

if (themeButton) {
  themeButton.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  });
}

function setMenu(open) {
  if (!menuButton || !mobileMenu) return;
  const isOpen = Boolean(open);
  menuButton.classList.toggle('active', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  mobileMenu.hidden = !isOpen;
  document.body.classList.toggle('menu-open', isOpen);
  if (window.innerWidth <= 880) {
    mobileMenu.style.display = isOpen ? 'flex' : 'none';
    mobileMenu.style.opacity = isOpen ? '1' : '0';
    mobileMenu.style.transform = isOpen ? 'translateX(0)' : 'translateX(18px)';
    mobileMenu.style.pointerEvents = isOpen ? 'auto' : 'none';
  } else {
    mobileMenu.style.display = '';
    mobileMenu.style.opacity = '';
    mobileMenu.style.transform = '';
    mobileMenu.style.pointerEvents = '';
  }
  if (isOpen && window.innerWidth <= 880) {
    requestAnimationFrame(() => mobileMenu.querySelector('a')?.focus());
  } else if (!isOpen && document.activeElement instanceof HTMLElement && mobileMenu.contains(document.activeElement)) {
    menuButton.focus();
  }
}

if (menuButton && mobileMenu) {
  menuButton.addEventListener('click', () => {
    const shouldOpen = mobileMenu.hidden;
    setMenu(shouldOpen);
  });
}
if (mobileMenu) {
  mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
}
window.addEventListener('resize', () => {
  if (window.innerWidth > 880) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !mobileMenu.hidden) setMenu(false);
});
document.addEventListener('click', (event) => {
  if (!mobileMenu.hidden && !mobileMenu.contains(event.target) && event.target !== menuButton) setMenu(false);
});

function motionEnabled() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];

function readUtmFromSearch(search) {
  const params = new URLSearchParams(search);
  const utm = {};
  UTM_KEYS.forEach((key) => {
    const value = params.get(key);
    if (value) utm[key] = value.trim().slice(0, 80);
  });
  return utm;
}

function sessionUtmPayload() {
  const fromUrl = readUtmFromSearch(location.search);
  if (Object.keys(fromUrl).length) {
    try {
      sessionStorage.setItem('portfolio-utm', JSON.stringify(fromUrl));
    } catch {
      // Ignore storage restrictions.
    }
    return fromUrl;
  }
  try {
    const stored = sessionStorage.getItem('portfolio-utm');
    if (stored) return JSON.parse(stored);
  } catch {
    // Ignore parse/storage issues.
  }
  return {};
}

function pingIngress(event, extra = {}) {
  const utm = sessionUtmPayload();
  const payload = {
    event,
    href: location.href,
    referrer: document.referrer || '',
    lang: navigator.language || '',
    screen: `${window.screen.width}x${window.screen.height}`,
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone || '',
    ...utm,
    ...extra
  };
  fetch('/api/visit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
    keepalive: true,
    credentials: 'same-origin'
  }).catch(() => {});
}

function animateDialogOpen(dialog) {
  if (!dialog) return;
  dialog.classList.remove('dialog-animating-out');
  if (motionEnabled()) {
    dialog.classList.remove('dialog-animating-in');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => dialog.classList.add('dialog-animating-in'));
    });
  } else {
    dialog.classList.add('dialog-animating-in');
  }
}

function closeAnimatedDialog(dialog, finishClose, timerState) {
  if (!dialog?.open) return;
  if (!motionEnabled() || !dialog.classList.contains('dialog-animating-in')) {
    finishClose();
    return;
  }
  dialog.classList.remove('dialog-animating-in');
  dialog.classList.add('dialog-animating-out');
  const onTransitionEnd = (event) => {
    if (event.target !== dialog) return;
    dialog.removeEventListener('transitionend', onTransitionEnd);
    finishClose();
  };
  dialog.addEventListener('transitionend', onTransitionEnd);
  window.clearTimeout(timerState.id);
  timerState.id = window.setTimeout(finishClose, 320);
}

function galleryCardMarkup(photo) {
  return `
    <figure class="gallery-card${photo.tall ? ' gallery-tall' : ''} reveal">
      <button type="button" class="gallery-open" data-gallery="${photo.id}" aria-label="View photo: ${photo.alt}">
        <img src="${photo.src}" alt="${photo.alt}" loading="lazy" width="${photo.width}" height="${photo.height}">
        <span class="gallery-open-hint" aria-hidden="true">View photo</span>
      </button>
      <figcaption><span>${photo.eyebrow}</span>${photo.title}</figcaption>
    </figure>`;
}

function renderGallery() {
  if (!galleryGrid) return;
  galleryGrid.innerHTML = galleryPhotos.map(galleryCardMarkup).join('');
}

function setGalleryDialogContent(photo) {
  if (!photo || !photoDialogImage) return;
  photoDialogImage.src = photo.src;
  photoDialogImage.alt = photo.alt;
  photoDialogImage.width = photo.width;
  photoDialogImage.height = photo.height;
  if (photoDialogEyebrow) photoDialogEyebrow.textContent = photo.eyebrow;
  if (photoDialogTitle) photoDialogTitle.textContent = photo.title;
  if (photoDialogDownload) {
    photoDialogDownload.href = photo.src;
    photoDialogDownload.setAttribute('download', `${photo.id}.webp`);
  }
}

function openGallery(id, options = {}) {
  const photo = galleryPhotos.find((item) => item.id === id);
  if (!photo || !photoDialog) return;
  pingIngress('gallery_open', { photo: id });
  currentGalleryIndex = galleryPhotos.indexOf(photo);
  if (options.focusTrigger) galleryLastTrigger = options.focusTrigger;
  if (projectDialog?.open) finishDialogClose();
  setGalleryDialogContent(photo);
  const shareUrl = new URL(window.location.href);
  if (options.pushUrl !== false) {
    shareUrl.searchParams.delete('project');
    shareUrl.searchParams.set('photo', id);
    window.history.replaceState(null, '', shareUrl);
  }
  if (!photoDialog.open) {
    if (typeof photoDialog.showModal === 'function') {
      photoDialog.showModal();
    } else if (window.dialogPolyfill) {
      window.dialogPolyfill.registerDialog(photoDialog);
      photoDialog.showModal();
    }
    document.body.style.overflow = 'hidden';
    animateDialogOpen(photoDialog);
    requestAnimationFrame(() => photoDialogClose?.focus());
  }
}

function navigateGallery(delta) {
  if (!photoDialog?.open || !galleryPhotos.length) return;
  const nextIndex = (currentGalleryIndex + delta + galleryPhotos.length) % galleryPhotos.length;
  openGallery(galleryPhotos[nextIndex].id, { pushUrl: true, focusTrigger: galleryLastTrigger });
}

let photoDialogCloseTimer = { id: 0 };

function finishPhotoDialogClose() {
  window.clearTimeout(photoDialogCloseTimer.id);
  photoDialogCloseTimer.id = 0;
  if (!photoDialog?.open) {
    photoDialog?.classList.remove('dialog-animating-in', 'dialog-animating-out');
    return;
  }
  photoDialog.close();
  document.body.style.overflow = '';
  photoDialog.classList.remove('dialog-animating-in', 'dialog-animating-out');
  const shareUrl = new URL(window.location.href);
  if (shareUrl.searchParams.has('photo')) {
    shareUrl.searchParams.delete('photo');
    window.history.replaceState(null, '', `${shareUrl.pathname}${shareUrl.search}${shareUrl.hash}`);
  }
  if (galleryLastTrigger instanceof HTMLElement) {
    galleryLastTrigger.focus();
  }
}

function closePhotoDialog() {
  closeAnimatedDialog(photoDialog, finishPhotoDialogClose, photoDialogCloseTimer);
}

function projectCard(project, index) {
  const liveLink = project.live
    ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer" aria-label="Open ${project.title} live site">Live <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M10 14 19 5M19 14v5H5V5h5"/></svg></a>`
    : `<a href="${project.github}" target="_blank" rel="noopener noreferrer" aria-label="Open ${project.title} source">Source <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M10 14 19 5M19 14v5H5V5h5"/></svg></a>`;

  const artClass = project.preview ? ' project-art--preview' : '';
  const preview = project.preview
    ? `<img class="project-preview" src="${project.preview}" alt="" loading="lazy" decoding="async">`
    : '';

  return `
    <article class="project-card project-card-enter" style="--card-accent:${project.accent};--card-i:${index}">
      <div class="project-art${artClass}">
        <span class="project-status${project.status === 'Live' ? ' is-live' : ''}">${project.status}</span>
        ${preview}
        <span class="project-monogram" aria-hidden="true">${project.monogram}</span>
      </div>
      <div class="project-content">
        <div class="project-meta"><span>${project.type}</span><span>${project.year}</span></div>
        <h3>${project.title}</h3>
        <p>${project.summary}</p>
        <div class="project-tech">${project.tech.slice(0, 4).map((item) => `<span>${item}</span>`).join('')}</div>
        <div class="project-actions">
          <button class="project-detail-button" type="button" data-project="${project.id}">Details <span aria-hidden="true">→</span></button>
          ${liveLink}
        </div>
      </div>
    </article>`;
}

function getMatchedProjects() {
  const query = searchInput.value.trim().toLowerCase();
  return projects.filter((project) => {
    const filterMatch = activeFilter === 'all' || project.category.includes(activeFilter);
    const haystack = [project.title, project.type, project.summary, ...project.tech].join(' ').toLowerCase();
    return filterMatch && (!query || haystack.includes(query));
  });
}

function featuredCard(project) {
  const preview = project.preview
    ? `<img src="${project.preview}" alt="" width="400" height="220" loading="lazy" decoding="async">`
    : '';
  return `
    <a class="featured-card" href="${project.live}" target="_blank" rel="noopener noreferrer" style="--fc-accent:${project.accent}">
      <div class="featured-card-art">${preview}</div>
      <div>
        <h3>${project.title}</h3>
        <p>${project.type}</p>
        <div class="featured-card-meta"><span>Live</span><span aria-hidden="true">↗</span></div>
      </div>
    </a>`;
}

function renderFeaturedStrip() {
  if (!featuredStrip) return;
  const items = projects.filter((project) => project.category.includes('featured') && project.live);
  featuredStrip.innerHTML = items.length
    ? items.map(featuredCard).join('')
    : '';
}

function renderProjects() {
  const matched = getMatchedProjects();
  const queryActive = Boolean(searchInput.value.trim()) || activeFilter !== 'all';
  const visible = expanded || queryActive ? matched : matched.slice(0, 6);
  grid.innerHTML = visible.length
    ? visible.map((project, index) => projectCard(project, index)).join('')
    : '<div class="empty-projects empty-projects-enter">No project matches that search. Try another term or filter.</div>';
  resultCount.textContent = `${matched.length} project${matched.length === 1 ? '' : 's'} found`;
  if (resultCount) {
    resultCount.classList.remove('count-pulse');
    void resultCount.offsetWidth;
    resultCount.classList.add('count-pulse');
  }
  showAllButton.hidden = queryActive || matched.length <= 6;
  showAllButton.textContent = expanded ? 'Show fewer projects' : `Show all ${matched.length} projects`;
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    expanded = false;
    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });
    renderProjects();
  });
});

searchInput.addEventListener('input', renderProjects);
showAllButton.addEventListener('click', () => {
  expanded = !expanded;
  renderProjects();
  if (!expanded) document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
});

function openProject(id) {
  const project = projects.find((item) => item.id === id);
  if (!project) return;
  pingIngress('project_open', { project: id });
  if (photoDialog?.open) finishPhotoDialogClose();
  const liveButton = project.live ? `<a class="button button-primary" href="${project.live}" target="_blank" rel="noopener noreferrer">Open live site</a>` : '';
  dialogContent.innerHTML = `
    <div class="dialog-hero" style="--dialog-accent:${project.accent}"><span class="dialog-monogram" aria-hidden="true">${project.monogram}</span></div>
    <div class="dialog-body" style="--dialog-accent:${project.accent}">
      <p class="eyebrow">${project.type} · ${project.year}</p>
      <h2 id="dialog-title">${project.title}</h2>
      <p>${project.summary}</p>
      <ul class="dialog-features">${project.features.map((feature) => `<li>${feature}</li>`).join('')}</ul>
      <div class="tag-list">${project.tech.map((item) => `<span>${item}</span>`).join('')}</div>
      <div class="dialog-actions">
        ${liveButton}
        <a class="button button-ghost" href="${project.github}" target="_blank" rel="noopener noreferrer">View source</a>
      </div>
    </div>`;
  if (typeof projectDialog.showModal === 'function') {
    projectDialog.showModal();
  } else if (window.dialogPolyfill) {
    window.dialogPolyfill.registerDialog(projectDialog);
    projectDialog.showModal();
  }
  document.body.style.overflow = 'hidden';
  const shareUrl = new URL(window.location.href);
  shareUrl.searchParams.delete('photo');
  shareUrl.searchParams.set('project', id);
  window.history.replaceState(null, '', shareUrl);
  animateDialogOpen(projectDialog);
}

grid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-project]');
  if (button) openProject(button.dataset.project);
});

let dialogCloseTimer = { id: 0 };

function finishDialogClose() {
  window.clearTimeout(dialogCloseTimer.id);
  dialogCloseTimer.id = 0;
  if (!projectDialog.open) {
    projectDialog.classList.remove('dialog-animating-in', 'dialog-animating-out');
    return;
  }
  projectDialog.close();
  document.body.style.overflow = '';
  projectDialog.classList.remove('dialog-animating-in', 'dialog-animating-out');
  const shareUrl = new URL(window.location.href);
  if (shareUrl.searchParams.has('project')) {
    shareUrl.searchParams.delete('project');
    window.history.replaceState(null, '', `${shareUrl.pathname}${shareUrl.search}${shareUrl.hash}`);
  }
}

function closeDialog() {
  closeAnimatedDialog(projectDialog, finishDialogClose, dialogCloseTimer);
}

if (dialogClose) dialogClose.addEventListener('click', closeDialog);
projectDialog.addEventListener('click', (event) => {
  if (event.target === projectDialog) closeDialog();
});
projectDialog.addEventListener('close', () => {
  document.body.style.overflow = '';
  projectDialog.classList.remove('dialog-animating-in', 'dialog-animating-out');
});

projectDialog.addEventListener('cancel', (event) => {
  if (!motionEnabled()) return;
  event.preventDefault();
  closeDialog();
});

if (galleryGrid) {
  renderGallery();
  galleryGrid.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-gallery]');
    if (!trigger) return;
    openGallery(trigger.dataset.gallery, { focusTrigger: trigger });
  });
}

if (photoDialogClose) photoDialogClose.addEventListener('click', closePhotoDialog);
if (photoDialogPrev) photoDialogPrev.addEventListener('click', () => navigateGallery(-1));
if (photoDialogNext) photoDialogNext.addEventListener('click', () => navigateGallery(1));
if (photoDialog) {
  photoDialog.addEventListener('click', (event) => {
    if (event.target === photoDialog) closePhotoDialog();
  });
  photoDialog.addEventListener('close', () => {
    if (!projectDialog?.open) document.body.style.overflow = '';
    photoDialog.classList.remove('dialog-animating-in', 'dialog-animating-out');
  });
  photoDialog.addEventListener('cancel', (event) => {
    if (!motionEnabled()) return;
    event.preventDefault();
    closePhotoDialog();
  });
  let swipeStartX = 0;
  photoDialog.addEventListener('touchstart', (event) => {
    swipeStartX = event.changedTouches[0].screenX;
  }, { passive: true });
  photoDialog.addEventListener('touchend', (event) => {
    const deltaX = event.changedTouches[0].screenX - swipeStartX;
    if (Math.abs(deltaX) < 48) return;
    navigateGallery(deltaX > 0 ? -1 : 1);
  }, { passive: true });
}

document.addEventListener('keydown', (event) => {
  if (!photoDialog?.open) return;
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    navigateGallery(-1);
  }
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    navigateGallery(1);
  }
});

renderFeaturedStrip();
renderProjects();

const heroStats = document.querySelector('.hero-stats');
if (heroStats && 'IntersectionObserver' in window) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      statsObserver.disconnect();
      if (!motionEnabled()) return;
      heroStats.querySelectorAll('strong').forEach((element, index) => {
        const original = element.textContent.trim();
        const match = original.match(/^(\d+)(.*)$/);
        if (!match) return;
        const target = Number(match[1]);
        const suffix = match[2];
        const duration = 860;
        const delay = index * 90;
        const startAt = performance.now() + delay;
        const step = (now) => {
          if (now < startAt) {
            requestAnimationFrame(step);
            return;
          }
          const progress = Math.min(1, (now - startAt) / duration);
          const eased = 1 - (1 - progress) ** 3;
          element.textContent = `${Math.round(target * eased)}${suffix}`;
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    });
  }, { threshold: 0.35 });
  statsObserver.observe(heroStats);
}

function markRevealVisible(items) {
  items.forEach((item) => item.classList.add('visible'));
}

function setupFeedScrollReveals() {
  const revealItems = [...document.querySelectorAll('.reveal')];
  document.querySelectorAll('#home .reveal').forEach((item) => item.classList.add('visible'));

  const earlyVisible = revealItems.filter((item) => {
    if (item.closest('#home')) return false;
    const rect = item.getBoundingClientRect();
    return rect.top < window.innerHeight * 0.92;
  });
  markRevealVisible(earlyVisible);

  if (!('IntersectionObserver' in window)) {
    markRevealVisible(revealItems);
    return;
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '0px 0px 12% 0px' });

  revealItems.forEach((item) => {
    if (!item.classList.contains('visible')) revealObserver.observe(item);
  });
}

setupFeedScrollReveals();

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.desktop-nav a')];
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: '-35% 0px -55%', threshold: 0 });
  sections.forEach((section) => sectionObserver.observe(section));
}

function updateScrollUI() {
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 18);
  }
  if (backToTop) {
    backToTop.classList.toggle('visible', window.scrollY > 700);
  }
}
window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

if (backToTop) {
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const original = button.textContent;
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = 'Email copied';
    } catch {
      button.textContent = button.dataset.copy;
    }
    window.setTimeout(() => { button.textContent = original; }, 2200);
  });
});

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', () => {
    const submit = contactForm.querySelector('.submit-button');
    if (submit) {
      submit.textContent = 'Sending…';
      submit.disabled = true;
    }
    const formData = new FormData(contactForm);
    pingIngress('contact_submit', {
      contact_name: String(formData.get('name') || ''),
      contact_email: String(formData.get('email') || '')
    });
  });
}

document.querySelectorAll('a[download][href*="Monirul-Hasan-Mithu-CV"]').forEach((link) => {
  link.addEventListener('click', () => pingIngress('cv_download'));
});

document.addEventListener(
  'click',
  (event) => {
    const anchor = event.target.closest('a[href]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
    if (anchor.hasAttribute('download')) return;
    let url;
    try {
      url = new URL(href, location.href);
    } catch {
      return;
    }
    if (url.origin === location.origin && url.pathname === location.pathname && !url.search) return;
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
    const label =
      (anchor.getAttribute('aria-label') || anchor.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80) ||
      url.hostname;
    pingIngress('outbound_click', {
      link: url.href.slice(0, 500),
      link_label: label
    });
  },
  true
);

const launchParams = new URLSearchParams(window.location.search);
pingIngress('page_view', {
  project: launchParams.get('project') || '',
  photo: launchParams.get('photo') || ''
});

const currentYear = document.getElementById('current-year');
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}
const sharePhotoId = launchParams.get('photo');
const shareProjectId = launchParams.get('project');
if (sharePhotoId && galleryPhotos.some((item) => item.id === sharePhotoId)) {
  window.setTimeout(() => openGallery(sharePhotoId), motionEnabled() ? 320 : 0);
} else if (shareProjectId && projects.some((item) => item.id === shareProjectId)) {
  window.setTimeout(() => openProject(shareProjectId), motionEnabled() ? 320 : 0);
}

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
