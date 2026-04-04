<?php
if (!defined('APP_RUNNING')) {
    $_GET['route'] = 'blog';
    require __DIR__ . '/index.php';
    return;
}
?>
<div class="page page-blog">
  <div class="page-hero page-hero-blog" data-text="BLOG">
    <div class="page-hero-content">
      <span class="section-tag">KNOWLEDGE HUB</span>
      <h1>Skate <span class="accent">Blog</span></h1>
      <div class="page-crumbs">
        <a href="<?= htmlspecialchars(route_url('home'), ENT_QUOTES, 'UTF-8') ?>">Home</a>
        <span>/</span>
        <span>Blogs</span>
      </div>
    </div>
  </div>
  <section class="blog-section section-pad">
    <div class="container">
      <div class="blog-grid" id="blogGrid"></div>
    </div>
  </section>
</div>
