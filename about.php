<?php
if (!defined('APP_RUNNING')) {
    $_GET['route'] = 'about';
    require __DIR__ . '/index.php';
    return;
}
?>
<div class="page page-about">
  <div class="page-hero page-hero-about" data-text="ABOUT">
    <div class="page-hero-content">
      <span class="section-tag">OUR STORY</span>
      <h1>About <span class="accent">FORTROLLER</span></h1>
      <div class="page-crumbs">
        <a href="<?= htmlspecialchars(route_url('home'), ENT_QUOTES, 'UTF-8') ?>">Home</a>
        <span>/</span>
        <span>About Us</span>
      </div>
    </div>
  </div>
  <section class="about-section section-pad">
    <div class="container">
      <div class="about-grid">
        <div class="about-text reveal">
          <span class="section-tag">HOW IT STARTED</span>
          <h2 class="section-title">From Passion to <span class="accent">Purpose</span></h2>
          <p>FORTROLLER was born in the streets of Kampala in 2017. What started as a small group of skaters who couldn't find quality gear locally evolved into East Africa's most trusted skate shop.</p>
          <p style="margin-top:1rem">Frustrated by expensive imports and poor quality boards, our founders decided to take matters into their own hands - building relationships with top international brands and bringing premium skate culture to Uganda and beyond.</p>
          <p style="margin-top:1rem">Today, FORTROLLER stocks over 500 products from 15+ globally recognized brands and serves thousands of skaters across Uganda, Kenya, Tanzania, and Rwanda.</p>
        </div>
        <div class="about-visual reveal">
          <div class="founder-card">
            <div class="founder-photo-wrap">
              <span class="founder-badge">Founder Spotlight</span>
              <img src="<?= htmlspecialchars(asset_url('images/team/ceo.png'), ENT_QUOTES, 'UTF-8') ?>" alt="Okello James, Founder and CEO" class="founder-photo" loading="lazy" decoding="async">
            </div>
            <div class="founder-card-body">
              <span class="founder-kicker">Leadership</span>
              <h3>Okello James</h3>
              <div class="founder-role">Founder &amp; CEO</div>
              <p>"We built FORTROLLER to give East African skaters access to premium gear, real community, and a brand they can proudly call their own."</p>
              <div class="founder-meta">
                <span>Since 2017</span>
                <span>Kampala, Uganda</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section class="mission-section">
    <div class="container">
      <div class="mission-grid">
        <div class="mission-card reveal">
          <div class="m-icon"><i class="fas fa-bullseye"></i></div>
          <h3>Our Mission</h3>
          <p>To make premium skate gear accessible to every skater in East Africa while growing and supporting the local skate community.</p>
        </div>
        <div class="mission-card reveal">
          <div class="m-icon"><i class="fas fa-eye"></i></div>
          <h3>Our Vision</h3>
          <p>To become the #1 skate gear destination across all of Africa, inspiring a new generation of riders to push the limits.</p>
        </div>
        <div class="mission-card reveal">
          <div class="m-icon"><i class="fas fa-heart"></i></div>
          <h3>Our Values</h3>
          <p>Authenticity, community, quality, and passion. We're skaters first, business second - that's what makes us different.</p>
        </div>
      </div>
    </div>
  </section>
  <div class="parallax-banner" style="min-height:40vh">
    <div class="parallax-bg parallax-bg-about"></div>
    <div class="parallax-overlay"></div>
    <div class="parallax-content">
      <h2>THE CULTURE<br><span>LIVES HERE</span></h2>
      <p>Street culture. Extreme sports. Youth energy.</p>
    </div>
  </div>
</div>
