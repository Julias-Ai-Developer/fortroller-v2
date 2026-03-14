/* ========================================
   GRINDHAUS - JavaScript
   ======================================== */

'use strict';

const productImageCycle = [
  'images/shop/shop-item (1).jpg',
  'images/shop/shop-item (2).jpg',
  'images/shop/shop-item (3).jpg',
  'images/shop/shop-item (4).jpg',
  'images/shop/shop-item (5).jpg',
];

const galleryImageCycle = [
  'images/skatters (1).jpg',
  'images/skatters (2).jpg',
  'images/skatters (3).jpg',
  'images/shop/shop-item (1).jpg',
  'images/shop/shop-item (2).jpg',
  'images/shop/shop-item (3).jpg',
  'images/shop/shop-item (4).jpg',
  'images/shop/shop-item (5).jpg',
];

const blogImageCycle = [
  'images/skatters (1).jpg',
  'images/skatters (2).jpg',
  'images/shop/shop-item (1).jpg',
  'images/shop/shop-item (3).jpg',
  'images/skatters (3).jpg',
  'images/shop/shop-item (4).jpg',
];

const teamImageCycle = [
  'images/team/ceo.png',
  'images/team/lady.jpg',
  'images/team/Project manager.jpg',
  'images/team/vvv.jpg',
];

// ========================================
// DATA
// ========================================
const products = [
  { id:1, name:'Pro Street Deck 8.0"', cat:'skateboard', catLabel:'Skateboard', price:89, oldPrice:120, rating:5, reviews:42, badge:'HOT', emoji:'🛹', bg:'linear-gradient(135deg,#1a1a00,#2d2d00)' },
  { id:2, name:'Longboard Cruiser 40"', cat:'longboard', catLabel:'Longboard', price:149, oldPrice:180, rating:5, reviews:28, badge:'NEW', emoji:'🏄', bg:'linear-gradient(135deg,#0d1a00,#1a2d00)' },
  { id:3, name:'Pro Helmet Black', cat:'gear', catLabel:'Protective Gear', price:55, oldPrice:75, rating:4, reviews:65, badge:'SALE', emoji:'⛑️', bg:'linear-gradient(135deg,#1a0000,#2d0000)' },
  { id:4, name:'Speed Wheels 52mm', cat:'wheels', catLabel:'Wheels', price:35, oldPrice:48, rating:5, reviews:90, badge:'HOT', emoji:'⚙️', bg:'linear-gradient(135deg,#001a1a,#002d2d)' },
  { id:5, name:'Skate Shoes Vulc', cat:'shoes', catLabel:'Skate Shoes', price:79, oldPrice:110, rating:4, reviews:33, badge:'NEW', emoji:'👟', bg:'linear-gradient(135deg,#1a001a,#2d002d)' },
  { id:6, name:'Ceramic Bearings (8-pack)', cat:'bearings', catLabel:'Bearings', price:28, oldPrice:40, rating:5, reviews:55, badge:'HOT', emoji:'🔩', bg:'linear-gradient(135deg,#00001a,#00002d)' },
  { id:7, name:'Street Complete Setup', cat:'skateboard', catLabel:'Skateboard', price:125, oldPrice:160, rating:5, reviews:22, badge:'DEAL', emoji:'🛹', bg:'linear-gradient(135deg,#1a0d00,#2d1a00)' },
  { id:8, name:'Knee & Elbow Pads Set', cat:'gear', catLabel:'Protective Gear', price:42, oldPrice:60, rating:4, reviews:48, badge:'SAFE', emoji:'🦺', bg:'linear-gradient(135deg,#0a1a00,#152d00)' },
  { id:9, name:'Graphic Deck 7.75"', cat:'decks', catLabel:'Decks', price:65, oldPrice:90, rating:4, reviews:31, badge:'ART', emoji:'🎨', bg:'linear-gradient(135deg,#1a0a0a,#2d1515)' },
  { id:10, name:'Downhill Longboard 44"', cat:'longboard', catLabel:'Longboard', price:179, oldPrice:220, rating:5, reviews:17, badge:'PRO', emoji:'🚀', bg:'linear-gradient(135deg,#001a0a,#002d15)' },
  { id:11, name:'Grip Tape Roll', cat: 'bearings', catLabel:'Accessories', price:12, oldPrice:18, rating:4, reviews:80, badge:'NEED', emoji:'📎', bg:'linear-gradient(135deg,#1a1a1a,#2d2d2d)' },
  { id:12, name:'Skate Tool All-in-One', cat:'bearings', catLabel:'Accessories', price:22, oldPrice:32, rating:5, reviews:110, badge:'MUST', emoji:'🔧', bg:'linear-gradient(135deg,#0a0a1a,#15152d)' },
];

const teamMembers = [
  { name:'Okello James', role:'Founder & Head Skater', desc:'Started skating at 14, founded GRINDHAUS in 2017. James oversees all product sourcing and brand partnerships.', emoji:'🤙', bg:'linear-gradient(135deg,#1a1a00,#2d2d05)', socials:['instagram','tiktok','youtube'] },
  { name:'Aisha Namukasa', role:'Brand Manager', desc:'Marketing expert and skate culture enthusiast. Aisha runs our social media and community events.', emoji:'✨', bg:'linear-gradient(135deg,#0d1a00,#1a2d00)', socials:['instagram','twitter','linkedin'] },
  { name:'Brian Ssemwanga', role:'Lead Technician', desc:'Certified skate technician with 10+ years experience. Brian builds and maintains all custom setups.', emoji:'🔧', bg:'linear-gradient(135deg,#1a0d00,#2d1a00)', socials:['instagram','youtube'] },
  { name:'Priya Sharma', role:'Customer Experience', desc:'Priya ensures every customer gets the perfect gear for their skill level and skating style.', emoji:'💛', bg:'linear-gradient(135deg,#001a1a,#002d2d)', socials:['instagram','linkedin'] },
  { name:'Derick Mugisha', role:'Events Coordinator', desc:'Organizes skate competitions, workshops, and community events across East Africa.', emoji:'🎉', bg:'linear-gradient(135deg,#1a001a,#2d002d)', socials:['instagram','tiktok'] },
  { name:'Sarah Kato', role:'Content Creator', desc:'Photographer, videographer and skater. Sarah captures the culture and creates our visual content.', emoji:'📷', bg:'linear-gradient(135deg,#00001a,#00002d)', socials:['instagram','youtube','tiktok'] },
];

const galleryItems = [
  { emoji:'🛹', caption:'Street Session – Kampala', cat:'street', wide:true, bg:'linear-gradient(135deg,#1a1a00,#2d2d00)' },
  { emoji:'🏆', caption:'East Africa Skate Cup 2024', cat:'events', bg:'linear-gradient(135deg,#0d1a00,#1a2d00)' },
  { emoji:'🎉', caption:'Community Skate Day', cat:'community', bg:'linear-gradient(135deg,#1a0d00,#2d1a00)' },
  { emoji:'🌇', caption:'Sunset Grind Session', cat:'street', tall:true, bg:'linear-gradient(135deg,#001a1a,#002d2d)' },
  { emoji:'👥', caption:'Squad at Acacia Mall', cat:'community', bg:'linear-gradient(135deg,#1a001a,#2d002d)' },
  { emoji:'🚀', caption:'Big Air Contest 2024', cat:'events', wide:true, bg:'linear-gradient(135deg,#00001a,#00002d)' },
  { emoji:'🎨', caption:'Custom Board Art Session', cat:'community', bg:'linear-gradient(135deg,#1a1500,#2d2500)' },
  { emoji:'🌟', caption:'Beginners Workshop', cat:'events', bg:'linear-gradient(135deg,#001a0a,#002d15)' },
  { emoji:'🔥', caption:'Rail Grinds – Downtown', cat:'street', bg:'linear-gradient(135deg,#1a0a00,#2d1500)' },
  { emoji:'🏅', caption:'Nairobi Skate Open', cat:'events', bg:'linear-gradient(135deg,#0a1a00,#152d00)' },
  { emoji:'❤️', caption:'Family Skate Sunday', cat:'community', bg:'linear-gradient(135deg,#1a0000,#2d0000)' },
  { emoji:'⚡', caption:'Speed Run – Nakivubo', cat:'street', bg:'linear-gradient(135deg,#001500,#002d00)' },
];

const blogPosts = [
  { title:'How to Choose Your First Skateboard', cat:'Beginner Guide', date:'Mar 2025', excerpt:'Buying your first board can be overwhelming. We break down everything you need to know — deck size, wheel hardness, and more.', emoji:'🛹', bg:'linear-gradient(135deg,#1a1a00,#2d2d00)' },
  { title:'Top 5 Skate Spots in Kampala', cat:'Lifestyle', date:'Feb 2025', excerpt:'From Nakivubo to Acacia Avenue — we explore the best streets, parks, and open spaces to skate in the heart of Uganda\'s capital.', emoji:'🗺️', bg:'linear-gradient(135deg,#0d1a00,#1a2d00)' },
  { title:'Longboard vs Skateboard: Which is Right for You?', cat:'Product Guide', date:'Feb 2025', excerpt:'Two boards, very different vibes. Learn the key differences and figure out which setup matches your riding goals.', emoji:'🤔', bg:'linear-gradient(135deg,#001a1a,#002d2d)' },
  { title:'Protective Gear: Why It\'s Non-Negotiable', cat:'Safety', date:'Jan 2025', excerpt:'Helmets, knee pads, wrist guards — we make the case for always gearing up, no matter your skill level.', emoji:'⛑️', bg:'linear-gradient(135deg,#1a0d00,#2d1a00)' },
  { title:'How We\'re Growing Skate Culture in East Africa', cat:'Culture', date:'Jan 2025', excerpt:'The skate scene in Uganda, Kenya, and Tanzania is booming. Here\'s how GRINDHAUS is contributing to the movement.', emoji:'🌍', bg:'linear-gradient(135deg,#1a001a,#2d002d)' },
  { title:'Bearing Maintenance: Keep Your Ride Smooth', cat:'Tech Tips', date:'Dec 2024', excerpt:'Dirty bearings kill speed and cause accidents. Here\'s our step-by-step guide to cleaning and maintaining your bearings.', emoji:'🔩', bg:'linear-gradient(135deg,#00001a,#00002d)' },
];

products.forEach((product, index) => {
  product.image = productImageCycle[index % productImageCycle.length];
});

galleryItems.forEach((item, index) => {
  item.image = galleryImageCycle[index % galleryImageCycle.length];
});

blogPosts.forEach((post, index) => {
  post.image = blogImageCycle[index % blogImageCycle.length];
});

teamMembers.forEach((member, index) => {
  member.image = teamImageCycle[index % teamImageCycle.length];
});

teamMembers.length = 4;
teamMembers[0].position = 'center 18%';
teamMembers[1].position = 'center 22%';
teamMembers[2].position = 'center 20%';
teamMembers[3].position = 'center 18%';

// ========================================
// PAGE NAVIGATION
// ========================================
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + name);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
  const activeLink = Array.from(document.querySelectorAll('.nav-link')).find(a => {
    const fn = a.getAttribute('onclick');
    return fn && fn.includes("'" + name + "'");
  });
  if (activeLink) activeLink.classList.add('active');
  // Close mobile menu
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
  // Init page-specific content
  if (name === 'shop') renderShopProducts('all');
  if (name === 'team') renderTeam();
  if (name === 'gallery') renderGallery('all');
  if (name === 'blog') renderBlog();
  handleScroll();
  scheduleVisualUpdate();
}

// ========================================
// RENDER PRODUCTS (Home)
// ========================================
function renderFeaturedProducts() {
  const container = document.getElementById('featuredProducts');
  if (!container) return;
  const featured = products.slice(0, 8);
  container.innerHTML = featured.map(p => productCardHTML(p)).join('');
}

function productCardHTML(p) {
  const stars = Array.from({length:5}, (_,i) =>
    `<i class="fas fa-star" style="opacity:${i < p.rating ? 1 : 0.25}"></i>`
  ).join('');
  return `
    <div class="product-card" data-cat="${p.cat}">
      <div class="product-img" style="--product-bg:${p.bg}; background:${p.bg}">
        ${p.image
          ? `<img src="${p.image}" alt="${p.name}" class="product-photo" loading="lazy" decoding="async">`
          : `<span style="font-size:4rem">${p.emoji}</span>`}
        ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
      </div>
      <div class="product-info">
        <div class="product-cat">${p.catLabel}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-stars">
          ${stars}
          <span>(${p.reviews})</span>
        </div>
        <div class="product-price-row">
          <span class="product-price">$${p.price}</span>
          ${p.oldPrice ? `<span class="product-price-old">$${p.oldPrice}</span>` : ''}
        </div>
        <a href="https://wa.me/256700123456?text=Hello,%20I%20would%20like%20to%20order%20the%20${encodeURIComponent(p.name)}%20priced%20at%20%24${p.price}." 
           target="_blank" class="btn-whatsapp" onclick="event.stopPropagation()">
          <i class="fab fa-whatsapp"></i> Order on WhatsApp
        </a>
      </div>
    </div>
  `;
}

// ========================================
// RENDER SHOP PRODUCTS
// ========================================
let currentFilter = 'all';

function renderShopProducts(filter) {
  currentFilter = filter;
  const container = document.getElementById('shopProducts');
  if (!container) return;
  const filtered = filter === 'all' ? products : products.filter(p => p.cat === filter);
  container.innerHTML = filtered.map(p => productCardHTML(p)).join('');
  const count = document.getElementById('productCount');
  if (count) count.textContent = `Showing ${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;
}

function filterProducts(cat, btn) {
  document.querySelectorAll('#shopFilters .filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderShopProducts(cat);
}

// ========================================
// RENDER TEAM
// ========================================
function renderTeam() {
  const container = document.getElementById('teamGrid');
  if (!container || container.children.length) return;
  container.innerHTML = teamMembers.map(m => `
    <div class="team-card">
      <div class="team-photo" style="background:${m.bg}">
        ${m.image
          ? `<img src="${m.image}" alt="${m.name}" class="team-photo-img" style="object-position:${m.position || 'center'}" loading="lazy" decoding="async">`
          : `<span style="font-size:5rem;position:relative;z-index:1">${m.emoji}</span>`}
      </div>
      <div class="team-info">
        <h3>${m.name}</h3>
        <div class="team-role">${m.role}</div>
        <p>${m.desc}</p>
        <div class="team-socials">
          ${m.socials.map(s => `<a href="#" aria-label="${s}"><i class="fab fa-${s}"></i></a>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

// ========================================
// RENDER GALLERY
// ========================================
let currentGalleryIndex = 0;
let visibleGallery = [];

function renderGallery(filter) {
  const container = document.getElementById('galleryGrid');
  if (!container) return;
  visibleGallery = filter === 'all' ? galleryItems : galleryItems.filter(g => g.cat === filter);
  container.innerHTML = visibleGallery.map((g, i) => `
    <div class="gallery-item ${g.wide ? 'wide' : ''} ${g.tall ? 'tall' : ''}" 
         style="background:${g.bg}" 
         onclick="openLightbox(${i})">
      ${g.image
        ? `<img src="${g.image}" alt="${g.caption}" class="gallery-photo" loading="lazy" decoding="async">`
        : `<span>${g.emoji}</span>`}
      <div class="gallery-overlay">
        <i class="fas fa-expand-alt"></i>
        <span>${g.caption}</span>
      </div>
    </div>
  `).join('');
}

function filterGallery(cat, btn) {
  document.querySelectorAll('.gallery-filters .filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderGallery(cat);
}

function openLightbox(index) {
  currentGalleryIndex = index;
  updateLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const item = visibleGallery[currentGalleryIndex];
  const visual = document.getElementById('lbVisual');
  visual.innerHTML = item.image
    ? `<img src="${item.image}" alt="${item.caption}" class="lightbox-photo" loading="eager" decoding="async">`
    : `<span>${item.emoji}</span>`;
  visual.style.background = item.bg;
  document.getElementById('lbCaption').textContent = item.caption;
}

function lbPrev(e) {
  e.stopPropagation();
  currentGalleryIndex = (currentGalleryIndex - 1 + visibleGallery.length) % visibleGallery.length;
  updateLightbox();
}
function lbNext(e) {
  e.stopPropagation();
  currentGalleryIndex = (currentGalleryIndex + 1) % visibleGallery.length;
  updateLightbox();
}

// ========================================
// RENDER BLOG
// ========================================
function renderBlog() {
  const container = document.getElementById('blogGrid');
  if (!container || container.children.length) return;
  container.innerHTML = blogPosts.map(p => `
    <div class="blog-card">
      <div class="blog-img" style="background:${p.bg}">
        ${p.image
          ? `<img src="${p.image}" alt="${p.title}" class="blog-photo" loading="lazy" decoding="async">`
          : `<span style="position:relative;z-index:1;font-size:4rem">${p.emoji}</span>`}
      </div>
      <div class="blog-info">
        <div class="blog-meta">
          <span class="blog-cat">${p.cat}</span>
          <span class="blog-date"><i class="fas fa-calendar" style="margin-right:0.3rem"></i>${p.date}</span>
        </div>
        <h3 class="blog-title">${p.title}</h3>
        <p class="blog-excerpt">${p.excerpt}</p>
        <a href="#" class="blog-read" onclick="showToast('Full article coming soon!')">
          Read More <i class="fas fa-arrow-right"></i>
        </a>
      </div>
    </div>
  `).join('');
}

// ========================================
// HERO SLIDER
// ========================================
let currentSlide = 0;
let slideTimer;

function updateSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.dot');
  slides.forEach((s,i) => s.classList.toggle('active', i === currentSlide));
  dots.forEach((d,i) => d.classList.toggle('active', i === currentSlide));
}

function nextSlide() {
  const slides = document.querySelectorAll('.hero-slide');
  currentSlide = (currentSlide + 1) % slides.length;
  updateSlider();
  resetTimer();
}

function prevSlide() {
  const slides = document.querySelectorAll('.hero-slide');
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  updateSlider();
  resetTimer();
}

function goSlide(n) {
  currentSlide = n;
  updateSlider();
  resetTimer();
}

function resetTimer() {
  clearInterval(slideTimer);
  slideTimer = setInterval(nextSlide, 5000);
}

let visualTicking = false;

function updateVisualEffects() {
  document.querySelectorAll('.parallax-bg').forEach(bg => {
    const parent = bg.closest('.parallax-banner');
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const drift = Math.max(-42, Math.min(42, rect.top * -0.12));
    bg.style.transform = `translate3d(0, ${drift}px, 0) scale(1.04)`;
    parent.style.setProperty('--river-shift', `${drift * 0.55}px`);
  });

  const activeSlide = document.querySelector('.hero-slide.active');
  if (activeSlide) {
    const rect = activeSlide.getBoundingClientRect();
    const drift = Math.max(-24, Math.min(24, rect.top * -0.08));
    activeSlide.style.setProperty('--hero-river-shift', `${drift}px`);
    const heroGraphic = activeSlide.querySelector('.hero-graphic');
    if (heroGraphic) heroGraphic.style.transform = `translate3d(0, ${drift * 0.45}px, 0)`;
  }

  visualTicking = false;
}

function scheduleVisualUpdate() {
  if (visualTicking) return;
  visualTicking = true;
  window.requestAnimationFrame(updateVisualEffects);
}

// ========================================
// NAVBAR SCROLL BEHAVIOR
// ========================================
function handleScroll() {
  const navbar = document.getElementById('navbar');
  const scrollTop = document.getElementById('scrollTop');
  const y = window.scrollY;
  if (navbar) navbar.classList.toggle('scrolled', y > 80);
  if (scrollTop) scrollTop.classList.toggle('visible', y > 400);
  // Stats counter
  const statNums = document.querySelectorAll('.stat-num');
  statNums.forEach(el => {
    if (!el.dataset.counted && isInViewport(el)) {
      animateCounter(el, parseInt(el.dataset.target));
      el.dataset.counted = '1';
    }
  });
  // Reveal animations
  document.querySelectorAll('.reveal').forEach(el => {
    if (isInViewport(el)) el.classList.add('visible');
  });
  scheduleVisualUpdate();
}

function isInViewport(el) {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight - 80;
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========================================
// COUNTER ANIMATION
// ========================================
function animateCounter(el, target) {
  let current = 0;
  const duration = 1500;
  const step = target / (duration / 16);
  const interval = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current >= target) clearInterval(interval);
  }, 16);
}

// ========================================
// HAMBURGER MENU
// ========================================
document.getElementById('hamburger').addEventListener('click', function() {
  this.classList.toggle('open');
  document.getElementById('navLinks').classList.toggle('open');
});

// ========================================
// CONTACT FORM
// ========================================
function submitForm(e) {
  e.preventDefault();
  showToast('Message sent! We\'ll get back to you soon 🎉');
  e.target.reset();
}

// ========================================
// NEWSLETTER
// ========================================
function subscribeNewsletter(e) {
  e.preventDefault();
  showToast('You\'re subscribed! Welcome to the GRINDHAUS crew 🛹');
  e.target.reset();
}

// ========================================
// TOAST
// ========================================
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ========================================
// KEYBOARD LIGHTBOX NAVIGATION
// ========================================
document.addEventListener('keydown', function(e) {
  const lb = document.getElementById('lightbox');
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lbPrev(e);
  if (e.key === 'ArrowRight') lbNext(e);
});

// ========================================
// INIT
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  // Render home page products
  renderFeaturedProducts();
  // Start slider
  slideTimer = setInterval(nextSlide, 5000);
  // Scroll listener
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', scheduleVisualUpdate, { passive: true });
  // Initial scroll check
  handleScroll();
  scheduleVisualUpdate();
  // Smooth link prevention
  document.querySelectorAll('.dropdown-menu a, .nav-link, .footer-links a').forEach(a => {
    a.addEventListener('click', function(e) {
      if (this.getAttribute('onclick')) e.preventDefault();
    });
  });
});

// Make functions globally accessible
window.showPage = showPage;
window.nextSlide = nextSlide;
window.prevSlide = prevSlide;
window.goSlide = goSlide;
window.filterProducts = filterProducts;
window.filterGallery = filterGallery;
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.lbPrev = lbPrev;
window.lbNext = lbNext;
window.scrollToTop = scrollToTop;
window.submitForm = submitForm;
window.subscribeNewsletter = subscribeNewsletter;
window.showToast = showToast;
