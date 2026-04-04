/* ========================================
   FORTROLLER - JavaScript
   ======================================== */

'use strict';

const currentPage = document.body.dataset.page || 'home';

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

const products = [
  { id: 1, name: 'Pro Street Deck 8.0"', cat: 'skateboard', catLabel: 'Skateboard', price: 89, oldPrice: 120, rating: 5, reviews: 42, badge: 'HOT', bg: 'linear-gradient(135deg,#1a1a00,#2d2d00)' },
  { id: 2, name: 'Longboard Cruiser 40"', cat: 'longboard', catLabel: 'Longboard', price: 149, oldPrice: 180, rating: 5, reviews: 28, badge: 'NEW', bg: 'linear-gradient(135deg,#0d1a00,#1a2d00)' },
  { id: 3, name: 'Pro Helmet Black', cat: 'gear', catLabel: 'Protective Gear', price: 55, oldPrice: 75, rating: 4, reviews: 65, badge: 'SALE', bg: 'linear-gradient(135deg,#1a0000,#2d0000)' },
  { id: 4, name: 'Speed Wheels 52mm', cat: 'wheels', catLabel: 'Wheels', price: 35, oldPrice: 48, rating: 5, reviews: 90, badge: 'HOT', bg: 'linear-gradient(135deg,#001a1a,#002d2d)' },
  { id: 5, name: 'Skate Shoes Vulc', cat: 'shoes', catLabel: 'Skate Shoes', price: 79, oldPrice: 110, rating: 4, reviews: 33, badge: 'NEW', bg: 'linear-gradient(135deg,#1a001a,#2d002d)' },
  { id: 6, name: 'Ceramic Bearings (8-pack)', cat: 'bearings', catLabel: 'Bearings', price: 28, oldPrice: 40, rating: 5, reviews: 55, badge: 'HOT', bg: 'linear-gradient(135deg,#00001a,#00002d)' },
  { id: 7, name: 'Street Complete Setup', cat: 'skateboard', catLabel: 'Skateboard', price: 125, oldPrice: 160, rating: 5, reviews: 22, badge: 'DEAL', bg: 'linear-gradient(135deg,#1a0d00,#2d1a00)' },
  { id: 8, name: 'Knee & Elbow Pads Set', cat: 'gear', catLabel: 'Protective Gear', price: 42, oldPrice: 60, rating: 4, reviews: 48, badge: 'SAFE', bg: 'linear-gradient(135deg,#0a1a00,#152d00)' },
  { id: 9, name: 'Graphic Deck 7.75"', cat: 'decks', catLabel: 'Decks', price: 65, oldPrice: 90, rating: 4, reviews: 31, badge: 'ART', bg: 'linear-gradient(135deg,#1a0a0a,#2d1515)' },
  { id: 10, name: 'Downhill Longboard 44"', cat: 'longboard', catLabel: 'Longboard', price: 179, oldPrice: 220, rating: 5, reviews: 17, badge: 'PRO', bg: 'linear-gradient(135deg,#001a0a,#002d15)' },
  { id: 11, name: 'Grip Tape Roll', cat: 'bearings', catLabel: 'Accessories', price: 12, oldPrice: 18, rating: 4, reviews: 80, badge: 'NEED', bg: 'linear-gradient(135deg,#1a1a1a,#2d2d2d)' },
  { id: 12, name: 'Skate Tool All-in-One', cat: 'bearings', catLabel: 'Accessories', price: 22, oldPrice: 32, rating: 5, reviews: 110, badge: 'MUST', bg: 'linear-gradient(135deg,#0a0a1a,#15152d)' },
];

const teamMembers = [
  { name: 'Okello James', role: 'Founder & Head Skater', desc: 'Started skating at 14 and founded FORTROLLER in 2017. James oversees all product sourcing and brand partnerships.', bg: 'linear-gradient(135deg,#1a1a00,#2d2d05)', socials: ['instagram', 'tiktok', 'youtube'] },
  { name: 'Aisha Namukasa', role: 'Brand Manager', desc: 'Marketing expert and skate culture enthusiast. Aisha runs our social media and community events.', bg: 'linear-gradient(135deg,#0d1a00,#1a2d00)', socials: ['instagram', 'twitter', 'linkedin'] },
  { name: 'Brian Ssemwanga', role: 'Lead Technician', desc: 'Certified skate technician with 10+ years experience. Brian builds and maintains all custom setups.', bg: 'linear-gradient(135deg,#1a0d00,#2d1a00)', socials: ['instagram', 'youtube'] },
  { name: 'Priya Sharma', role: 'Customer Experience', desc: 'Priya ensures every customer gets the perfect gear for their skill level and skating style.', bg: 'linear-gradient(135deg,#001a1a,#002d2d)', socials: ['instagram', 'linkedin'] },
];

const galleryItems = [
  { caption: 'Street Session - Kampala', cat: 'street', wide: true, bg: 'linear-gradient(135deg,#1a1a00,#2d2d00)' },
  { caption: 'East Africa Skate Cup 2024', cat: 'events', bg: 'linear-gradient(135deg,#0d1a00,#1a2d00)' },
  { caption: 'Community Skate Day', cat: 'community', bg: 'linear-gradient(135deg,#1a0d00,#2d1a00)' },
  { caption: 'Sunset Grind Session', cat: 'street', tall: true, bg: 'linear-gradient(135deg,#001a1a,#002d2d)' },
  { caption: 'Squad at Acacia Mall', cat: 'community', bg: 'linear-gradient(135deg,#1a001a,#2d002d)' },
  { caption: 'Big Air Contest 2024', cat: 'events', wide: true, bg: 'linear-gradient(135deg,#00001a,#00002d)' },
  { caption: 'Custom Board Art Session', cat: 'community', bg: 'linear-gradient(135deg,#1a1500,#2d2500)' },
  { caption: 'Beginners Workshop', cat: 'events', bg: 'linear-gradient(135deg,#001a0a,#002d15)' },
  { caption: 'Rail Grinds - Downtown', cat: 'street', bg: 'linear-gradient(135deg,#1a0a00,#2d1500)' },
  { caption: 'Nairobi Skate Open', cat: 'events', bg: 'linear-gradient(135deg,#0a1a00,#152d00)' },
  { caption: 'Family Skate Sunday', cat: 'community', bg: 'linear-gradient(135deg,#1a0000,#2d0000)' },
  { caption: 'Speed Run - Nakivubo', cat: 'street', bg: 'linear-gradient(135deg,#001500,#002d00)' },
];

const blogPosts = [
  { title: 'How to Choose Your First Skateboard', cat: 'Beginner Guide', date: 'Mar 2025', excerpt: 'Buying your first board can be overwhelming. We break down deck size, wheel hardness, and the essentials you need to start well.', bg: 'linear-gradient(135deg,#1a1a00,#2d2d00)' },
  { title: 'Top 5 Skate Spots in Kampala', cat: 'Lifestyle', date: 'Feb 2025', excerpt: 'From Nakivubo to Acacia Avenue, here are some of the best streets, parks, and open spaces to ride in Kampala.', bg: 'linear-gradient(135deg,#0d1a00,#1a2d00)' },
  { title: 'Longboard vs Skateboard: Which is Right for You?', cat: 'Product Guide', date: 'Feb 2025', excerpt: 'Two boards, very different vibes. Learn the key differences and figure out which setup matches your riding goals.', bg: 'linear-gradient(135deg,#001a1a,#002d2d)' },
  { title: 'Protective Gear: Why It\'s Non-Negotiable', cat: 'Safety', date: 'Jan 2025', excerpt: 'Helmets, knee pads, and wrist guards matter. Here is why gearing up should always be part of your ride.', bg: 'linear-gradient(135deg,#1a0d00,#2d1a00)' },
  { title: 'How We\'re Growing Skate Culture in East Africa', cat: 'Culture', date: 'Jan 2025', excerpt: 'The skate scene across Uganda, Kenya, and Tanzania is growing fast, and community spaces are helping it thrive.', bg: 'linear-gradient(135deg,#1a001a,#2d002d)' },
  { title: 'Bearing Maintenance: Keep Your Ride Smooth', cat: 'Tech Tips', date: 'Dec 2024', excerpt: 'Dirty bearings kill speed and increase risk. Here is a simple routine for cleaning and maintaining them.', bg: 'linear-gradient(135deg,#00001a,#00002d)' },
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

teamMembers[0].position = 'center 18%';
teamMembers[1].position = 'center 22%';
teamMembers[2].position = 'center 20%';
teamMembers[3].position = 'center 18%';

function renderFeaturedProducts() {
  const container = document.getElementById('featuredProducts');
  if (!container) return;

  container.innerHTML = products.slice(0, 8).map(productCardHTML).join('');
}

function productCardHTML(product) {
  const stars = Array.from({ length: 5 }, (_, index) => (
    `<i class="fas fa-star" style="opacity:${index < product.rating ? 1 : 0.25}"></i>`
  )).join('');

  return `
    <div class="product-card" data-cat="${product.cat}">
      <div class="product-img" style="--product-bg:${product.bg}; background:${product.bg}">
        <img src="${product.image}" alt="${product.name}" class="product-photo" loading="lazy" decoding="async">
        ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
      </div>
      <div class="product-info">
        <div class="product-cat">${product.catLabel}</div>
        <div class="product-name">${product.name}</div>
        <div class="product-stars">
          ${stars}
          <span>(${product.reviews})</span>
        </div>
        <div class="product-price-row">
          <span class="product-price">$${product.price}</span>
          ${product.oldPrice ? `<span class="product-price-old">$${product.oldPrice}</span>` : ''}
        </div>
        <a href="https://wa.me/256777281693?text=Hello,%20I%20would%20like%20to%20order%20the%20${encodeURIComponent(product.name)}%20priced%20at%20%24${product.price}."
           target="_blank" rel="noopener noreferrer" class="btn-whatsapp" onclick="event.stopPropagation()">
          <i class="fab fa-whatsapp"></i> Order on WhatsApp
        </a>
      </div>
    </div>
  `;
}

let currentFilter = 'all';

function renderShopProducts(filter) {
  currentFilter = filter;

  const container = document.getElementById('shopProducts');
  if (!container) return;

  const filtered = filter === 'all'
    ? products
    : products.filter((product) => product.cat === filter);

  container.innerHTML = filtered.map(productCardHTML).join('');

  const count = document.getElementById('productCount');
  if (count) {
    count.textContent = `Showing ${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;
  }
}

function filterProducts(category, button) {
  document.querySelectorAll('#shopFilters .filter-btn').forEach((item) => item.classList.remove('active'));
  if (button) button.classList.add('active');
  renderShopProducts(category);
}

function renderTeam() {
  const container = document.getElementById('teamGrid');
  if (!container || container.children.length) return;

  container.innerHTML = teamMembers.map((member) => `
    <div class="team-card">
      <div class="team-photo" style="background:${member.bg}">
        <img src="${member.image}" alt="${member.name}" class="team-photo-img" style="object-position:${member.position || 'center'}" loading="lazy" decoding="async">
      </div>
      <div class="team-info">
        <h3>${member.name}</h3>
        <div class="team-role">${member.role}</div>
        <p>${member.desc}</p>
        <div class="team-socials">
          ${member.socials.map((social) => `<a href="#" aria-label="${social}"><i class="fab fa-${social}"></i></a>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

let currentGalleryIndex = 0;
let visibleGallery = [];

function renderGallery(filter) {
  const container = document.getElementById('galleryGrid');
  if (!container) return;

  visibleGallery = filter === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.cat === filter);

  container.innerHTML = visibleGallery.map((item, index) => `
    <div class="gallery-item ${item.wide ? 'wide' : ''} ${item.tall ? 'tall' : ''}"
         style="background:${item.bg}"
         onclick="openLightbox(${index})">
      <img src="${item.image}" alt="${item.caption}" class="gallery-photo" loading="lazy" decoding="async">
      <div class="gallery-overlay">
        <i class="fas fa-expand-alt"></i>
        <span>${item.caption}</span>
      </div>
    </div>
  `).join('');
}

function filterGallery(category, button) {
  document.querySelectorAll('.gallery-filters .filter-btn').forEach((item) => item.classList.remove('active'));
  if (button) button.classList.add('active');
  renderGallery(category);
}

function openLightbox(index) {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox || !visibleGallery.length) return;

  currentGalleryIndex = index;
  updateLightbox();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const item = visibleGallery[currentGalleryIndex];
  if (!item) return;

  const visual = document.getElementById('lbVisual');
  const caption = document.getElementById('lbCaption');

  if (!visual || !caption) return;

  visual.innerHTML = `<img src="${item.image}" alt="${item.caption}" class="lightbox-photo" loading="eager" decoding="async">`;
  visual.style.background = item.bg;
  caption.textContent = item.caption;
}

function lbPrev(event) {
  event.stopPropagation();
  if (!visibleGallery.length) return;

  currentGalleryIndex = (currentGalleryIndex - 1 + visibleGallery.length) % visibleGallery.length;
  updateLightbox();
}

function lbNext(event) {
  event.stopPropagation();
  if (!visibleGallery.length) return;

  currentGalleryIndex = (currentGalleryIndex + 1) % visibleGallery.length;
  updateLightbox();
}

function renderBlog() {
  const container = document.getElementById('blogGrid');
  if (!container || container.children.length) return;

  container.innerHTML = blogPosts.map((post) => `
    <div class="blog-card">
      <div class="blog-img" style="background:${post.bg}">
        <img src="${post.image}" alt="${post.title}" class="blog-photo" loading="lazy" decoding="async">
      </div>
      <div class="blog-info">
        <div class="blog-meta">
          <span class="blog-cat">${post.cat}</span>
          <span class="blog-date"><i class="fas fa-calendar" style="margin-right:0.3rem"></i>${post.date}</span>
        </div>
        <h3 class="blog-title">${post.title}</h3>
        <p class="blog-excerpt">${post.excerpt}</p>
        <a href="#" class="blog-read" onclick="showToast('Full article coming soon!')">
          Read More <i class="fas fa-arrow-right"></i>
        </a>
      </div>
    </div>
  `).join('');
}

let currentSlide = 0;
let slideTimer;

function updateSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.dot');
  if (!slides.length) return;

  slides.forEach((slide, index) => slide.classList.toggle('active', index === currentSlide));
  dots.forEach((dot, index) => dot.classList.toggle('active', index === currentSlide));
}

function nextSlide() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;

  currentSlide = (currentSlide + 1) % slides.length;
  updateSlider();
  resetTimer();
}

function prevSlide() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;

  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  updateSlider();
  resetTimer();
}

function goSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;

  currentSlide = index;
  updateSlider();
  resetTimer();
}

function resetTimer() {
  clearInterval(slideTimer);
  if (document.querySelectorAll('.hero-slide').length) {
    slideTimer = setInterval(nextSlide, 5000);
  }
}

let visualTicking = false;

function updateVisualEffects() {
  document.querySelectorAll('.parallax-bg').forEach((background) => {
    const parent = background.closest('.parallax-banner');
    if (!parent) return;

    const rect = parent.getBoundingClientRect();
    const drift = Math.max(-42, Math.min(42, rect.top * -0.12));
    background.style.transform = `translate3d(0, ${drift}px, 0) scale(1.04)`;
    parent.style.setProperty('--river-shift', `${drift * 0.55}px`);
  });

  const activeSlide = document.querySelector('.hero-slide.active');
  if (activeSlide) {
    const rect = activeSlide.getBoundingClientRect();
    const drift = Math.max(-24, Math.min(24, rect.top * -0.08));
    activeSlide.style.setProperty('--hero-river-shift', `${drift}px`);
  }

  visualTicking = false;
}

function scheduleVisualUpdate() {
  if (visualTicking) return;
  visualTicking = true;
  window.requestAnimationFrame(updateVisualEffects);
}

function handleScroll() {
  const navbar = document.getElementById('navbar');
  const scrollTop = document.getElementById('scrollTop');
  const y = window.scrollY;

  if (navbar) navbar.classList.toggle('scrolled', y > 80);
  if (scrollTop) scrollTop.classList.toggle('visible', y > 400);

  document.querySelectorAll('.stat-num').forEach((item) => {
    if (!item.dataset.counted && isInViewport(item)) {
      animateCounter(item, parseInt(item.dataset.target, 10));
      item.dataset.counted = '1';
    }
  });

  document.querySelectorAll('.reveal').forEach((item) => {
    if (isInViewport(item)) item.classList.add('visible');
  });

  scheduleVisualUpdate();
}

function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return rect.top < window.innerHeight - 80;
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function animateCounter(element, target) {
  let current = 0;
  const duration = 1500;
  const step = target / (duration / 16);
  const interval = setInterval(() => {
    current = Math.min(current + step, target);
    element.textContent = Math.floor(current);
    if (current >= target) clearInterval(interval);
  }, 16);
}

function submitForm(event) {
  event.preventDefault();
  showToast('Message sent! We will get back to you soon.');
  event.target.reset();
}

function subscribeNewsletter(event) {
  event.preventDefault();
  showToast('You are subscribed. Welcome to the FORTROLLER crew.');
  event.target.reset();
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 3500);
}

function initPage() {
  if (currentPage === 'home') renderFeaturedProducts();
  if (currentPage === 'shop') renderShopProducts(currentFilter);
  if (currentPage === 'team') renderTeam();
  if (currentPage === 'gallery') renderGallery('all');
  if (currentPage === 'blog') renderBlog();
}

document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function toggleMobileMenu() {
      this.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function handleAnchorClick(event) {
      const href = this.getAttribute('href');
      if (!href || href === '#') {
        event.preventDefault();
        return;
      }

      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  initPage();

  if (document.querySelectorAll('.hero-slide').length) {
    slideTimer = setInterval(nextSlide, 5000);
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', scheduleVisualUpdate, { passive: true });

  handleScroll();
  scheduleVisualUpdate();
});

document.addEventListener('keydown', (event) => {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox || !lightbox.classList.contains('open')) return;

  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') lbPrev(event);
  if (event.key === 'ArrowRight') lbNext(event);
});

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
