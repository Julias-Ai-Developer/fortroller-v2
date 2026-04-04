<?php
if (!defined('APP_RUNNING')) {
    $_GET['route'] = 'gallery';
    require __DIR__ . '/index.php';
    return;
}
?>
<div class="page page-gallery">
  <div class="page-hero page-hero-gallery" data-text="GALLERY">
    <div class="page-hero-content">
      <span class="section-tag">CAPTURED MOMENTS</span>
      <h1>Our <span class="accent">Gallery</span></h1>
      <div class="page-crumbs">
        <a href="<?= htmlspecialchars(route_url('home'), ENT_QUOTES, 'UTF-8') ?>">Home</a>
        <span>/</span>
        <span>Gallery</span>
      </div>
    </div>
  </div>
  <section class="gallery-section section-pad">
    <div class="container">
      <div class="gallery-filters">
        <button class="filter-btn active" onclick="filterGallery('all', this)">All</button>
        <button class="filter-btn" onclick="filterGallery('events', this)">Events</button>
        <button class="filter-btn" onclick="filterGallery('street', this)">Street</button>
        <button class="filter-btn" onclick="filterGallery('community', this)">Community</button>
      </div>
      <div class="gallery-grid" id="galleryGrid"></div>
    </div>
  </section>
  <div class="lightbox" id="lightbox" onclick="closeLightbox()">
    <button class="lb-close" onclick="closeLightbox()"><i class="fas fa-times"></i></button>
    <button class="lb-prev" onclick="lbPrev(event)"><i class="fas fa-chevron-left"></i></button>
    <div class="lb-content">
      <div class="lb-visual" id="lbVisual"></div>
      <p class="lb-caption" id="lbCaption"></p>
    </div>
    <button class="lb-next" onclick="lbNext(event)"><i class="fas fa-chevron-right"></i></button>
  </div>
</div>
