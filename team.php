<?php
if (!defined('APP_RUNNING')) {
    $_GET['route'] = 'team';
    require __DIR__ . '/index.php';
    return;
}
?>
<div class="page page-team">
  <div class="page-hero page-hero-team" data-text="TEAM">
    <div class="page-hero-content">
      <span class="section-tag">THE CREW</span>
      <h1>Our <span class="accent">Team</span></h1>
      <div class="page-crumbs">
        <a href="<?= htmlspecialchars(route_url('home'), ENT_QUOTES, 'UTF-8') ?>">Home</a>
        <span>/</span>
        <span>Our Team</span>
      </div>
    </div>
  </div>
  <section class="team-section section-pad">
    <div class="container">
      <div class="team-grid" id="teamGrid"></div>
    </div>
  </section>
</div>
