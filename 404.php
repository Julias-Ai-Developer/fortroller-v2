<?php
if (!defined('APP_RUNNING')) {
    require __DIR__ . '/index.php';
    return;
}
?>
<div class="page page-404">
  <div class="page-hero" data-text="404">
    <div class="page-hero-content">
      <span class="section-tag">NOT FOUND</span>
      <h1>Page <span class="accent">Missing</span></h1>
      <div class="page-crumbs">
        <a href="<?= htmlspecialchars(route_url('home'), ENT_QUOTES, 'UTF-8') ?>">Home</a>
        <span>/</span>
        <span>404</span>
      </div>
    </div>
  </div>
  <section class="section-pad">
    <div class="container" style="text-align:center">
      <p style="max-width:640px; margin:0 auto 1.5rem">The page you requested does not exist. You can head back to the homepage or browse the shop from there.</p>
      <a href="<?= htmlspecialchars(route_url('home'), ENT_QUOTES, 'UTF-8') ?>" class="btn-primary">Back Home</a>
    </div>
  </section>
</div>
