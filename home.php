<?php
if (!defined('APP_RUNNING')) {
    $_GET['route'] = 'home';
    require __DIR__ . '/index.php';
    return;
}
?>
<div class="page page-home">
  <section class="home-hero">
    <div class="home-hero-overlay"></div>
    <div class="home-hero-slope"></div>
    <div class="container home-hero-inner">
      <span class="hero-kicker">Skate Club Kampala</span>
      <h1 class="home-hero-title">Our Pricing</h1>
      <p class="home-hero-copy">Private lessons, weekend sessions, and community skate training for riders who want style, confidence, and real progress on the board.</p>
      <div class="home-hero-actions">
        <a href="<?= htmlspecialchars(route_url('shop'), ENT_QUOTES, 'UTF-8') ?>" class="btn-primary">View Pricing</a>
        <a href="<?= htmlspecialchars(route_url('contact'), ENT_QUOTES, 'UTF-8') ?>" class="btn-ghost-light">Contact Us</a>
      </div>
      <div class="home-breadcrumbs">
        <a href="<?= htmlspecialchars(route_url('home'), ENT_QUOTES, 'UTF-8') ?>">Home</a>
        <span>/</span>
        <span>Our Pricing</span>
      </div>
    </div>
  </section>

  <section class="pricing-showcase section-pad">
    <div class="container">
      <div class="section-intro split-intro">
        <div>
          <span class="section-kicker">Our Pricing</span>
          <h2 class="section-heading">We Offer Best Pricing</h2>
          <p class="section-copy">Choose the skate format that matches your pace. From first-timer confidence sessions to deep group coaching, every package is built to feel fun, social, and skill-focused.</p>
        </div>
        <div class="pricing-preview">
          <div class="preview-card">
            <img src="<?= htmlspecialchars(asset_url('images/skatters (2).jpg'), ENT_QUOTES, 'UTF-8') ?>" alt="Skater training on a board" loading="lazy" decoding="async">
          </div>
          <div class="preview-card">
            <img src="<?= htmlspecialchars(asset_url('images/skatters (3).jpg'), ENT_QUOTES, 'UTF-8') ?>" alt="Two skaters practicing" loading="lazy" decoding="async">
          </div>
          <div class="preview-dots">
            <span class="active"></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>

      <div class="pricing-grid">
        <article class="pricing-card">
          <span class="pricing-label">Promo Lessons</span>
          <div class="pricing-value">$50 <small>/ Month</small></div>
          <p class="pricing-copy">A lighter entry package for new skaters who want steady weekend momentum.</p>
          <ul class="pricing-list">
            <li>2 group practice nights</li>
            <li>Basic board control drills</li>
            <li>Helmet and pads support</li>
            <li>Beginner safety coaching</li>
          </ul>
          <a href="<?= htmlspecialchars(route_url('contact'), ENT_QUOTES, 'UTF-8') ?>" class="btn-primary">Book Now</a>
        </article>

        <article class="pricing-card">
          <span class="pricing-label">Private Skate Party</span>
          <div class="pricing-value">$100 <small>/ Month</small></div>
          <p class="pricing-copy">Perfect for friends, birthdays, or smaller crews who want their own energy.</p>
          <ul class="pricing-list">
            <li>Tailored mini sessions</li>
            <li>1-on-1 instructor time</li>
            <li>Street basics and flow</li>
            <li>Easy group warmups</li>
          </ul>
          <a href="<?= htmlspecialchars(route_url('contact'), ENT_QUOTES, 'UTF-8') ?>" class="btn-primary">Book Now</a>
        </article>

        <article class="pricing-card featured">
          <span class="pricing-label">Group Lessons</span>
          <div class="pricing-value">$150 <small>/ Month</small></div>
          <p class="pricing-copy">Our most popular option for riders who want structure, community, and measurable progression.</p>
          <ul class="pricing-list">
            <li>4 weekly group sessions</li>
            <li>1 video review breakdown</li>
            <li>Progress tracking</li>
            <li>Community practice day</li>
          </ul>
          <a href="<?= htmlspecialchars(route_url('contact'), ENT_QUOTES, 'UTF-8') ?>" class="btn-primary">Book Now</a>
        </article>

        <article class="pricing-card">
          <span class="pricing-label">1-to-1 Private Lessons</span>
          <div class="pricing-value">$250 <small>/ Month</small></div>
          <p class="pricing-copy">Fast-track support for riders who want personal attention and custom goals.</p>
          <ul class="pricing-list">
            <li>Full private instruction</li>
            <li>Custom trick roadmap</li>
            <li>Protective gear guidance</li>
            <li>Technique refinement</li>
          </ul>
          <a href="<?= htmlspecialchars(route_url('contact'), ENT_QUOTES, 'UTF-8') ?>" class="btn-primary">Book Now</a>
        </article>
      </div>
    </div>
  </section>

  <section class="testimonial-band">
    <div class="testimonial-overlay"></div>
    <div class="container testimonial-inner">
      <div class="testimonial-chip">
        <img src="<?= htmlspecialchars(asset_url('images/team/vvv.jpg'), ENT_QUOTES, 'UTF-8') ?>" alt="John Doe testimonial avatar" loading="lazy" decoding="async">
        <div>
          <strong>John Doe</strong>
          <span>Student</span>
        </div>
      </div>
      <p class="testimonial-quote">"I joined with zero confidence and a lot of nerves. In a few weeks I could balance, turn, and finally enjoy skating with friends. The sessions feel welcoming, energetic, and seriously motivating."</p>
    </div>
  </section>

  <section class="instructors-section section-pad">
    <div class="container">
      <div class="section-intro center-intro">
        <span class="section-kicker">Our Team</span>
        <h2 class="section-heading">Meet Our Expert Instructors</h2>
        <p class="section-copy">Learn from riders who teach with patience, personality, and real street experience. Every session is built to make progress feel exciting, not intimidating.</p>
      </div>

      <div class="instructors-grid">
        <article class="instructor-card">
          <img src="<?= htmlspecialchars(asset_url('images/team/ceo.png'), ENT_QUOTES, 'UTF-8') ?>" alt="Eric Haston skate instructor" loading="lazy" decoding="async">
          <div class="instructor-info">
            <h3>Eric Haston</h3>
            <span>Skate Instructor</span>
          </div>
        </article>
        <article class="instructor-card">
          <img src="<?= htmlspecialchars(asset_url('images/team/Project manager.jpg'), ENT_QUOTES, 'UTF-8') ?>" alt="James Porter owner and skater" loading="lazy" decoding="async">
          <div class="instructor-info">
            <h3>James Porter</h3>
            <span>Owner &amp; Skater</span>
          </div>
        </article>
        <article class="instructor-card">
          <img src="<?= htmlspecialchars(asset_url('images/team/lady.jpg'), ENT_QUOTES, 'UTF-8') ?>" alt="Benny Doe skate instructor" loading="lazy" decoding="async">
          <div class="instructor-info">
            <h3>Benny Doe</h3>
            <span>Skate Instructor</span>
          </div>
        </article>
      </div>
    </div>

    <div class="deck-strip">
      <div class="deck-card"><img src="<?= htmlspecialchars(asset_url('images/shop/shop-item (1).png'), ENT_QUOTES, 'UTF-8') ?>" alt="Graphic skateboard deck" loading="lazy" decoding="async"></div>
      <div class="deck-card"><img src="<?= htmlspecialchars(asset_url('images/shop/shop-item (2).jpg'), ENT_QUOTES, 'UTF-8') ?>" alt="Skateboard deck" loading="lazy" decoding="async"></div>
      <div class="deck-card"><img src="<?= htmlspecialchars(asset_url('images/shop/shop-item (3).jpg'), ENT_QUOTES, 'UTF-8') ?>" alt="Street skateboard design" loading="lazy" decoding="async"></div>
      <div class="deck-card"><img src="<?= htmlspecialchars(asset_url('images/shop/shop-item (4).jpg'), ENT_QUOTES, 'UTF-8') ?>" alt="Illustrated skateboard deck" loading="lazy" decoding="async"></div>
      <div class="deck-card"><img src="<?= htmlspecialchars(asset_url('images/shop/shop-item (5).jpg'), ENT_QUOTES, 'UTF-8') ?>" alt="Dark skateboard deck" loading="lazy" decoding="async"></div>
    </div>
  </section>

  <section class="community-banner">
    <div class="community-overlay"></div>
    <div class="container community-banner-inner">
      <div>
        <span class="section-kicker light">Join the Crew</span>
        <h2 class="community-title">Don't Hesitate to Join Our Community<br><span>Let's Fun and Learn Together!</span></h2>
        <a href="<?= htmlspecialchars(route_url('contact'), ENT_QUOTES, 'UTF-8') ?>" class="btn-primary">Join Now</a>
      </div>
      <a href="https://www.youtube.com/watch?v=_GBzvDf7sE0" target="_blank" rel="noopener noreferrer" class="play-button" aria-label="Play featured skate video">
        <i class="fas fa-play"></i>
      </a>
    </div>
  </section>

  <section class="blog-teasers section-pad">
    <div class="container">
      <div class="section-intro center-intro">
        <span class="section-kicker">Our Blog</span>
        <h2 class="section-heading">Latest Blog &amp; Articles</h2>
        <p class="section-copy">Fresh ideas, skate tips, and community stories from the crew. Keep up with the culture while you sharpen your ride.</p>
      </div>

      <div class="blog-teaser-grid">
        <article class="article-card">
          <img src="<?= htmlspecialchars(asset_url('images/skatters (1).jpg'), ENT_QUOTES, 'UTF-8') ?>" alt="Old school skateboarding article" loading="lazy" decoding="async">
          <span class="article-tag">Trends</span>
          <h3>Old School Skateboards - Christian Doe Hammerhead Skate Deck</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor.</p>
          <a href="<?= htmlspecialchars(route_url('blog'), ENT_QUOTES, 'UTF-8') ?>">Read More <i class="fas fa-arrow-right"></i></a>
        </article>

        <article class="article-card">
          <img src="<?= htmlspecialchars(asset_url('images/shop/shop-item (1).jpg'), ENT_QUOTES, 'UTF-8') ?>" alt="Skate news article" loading="lazy" decoding="async">
          <span class="article-tag">News</span>
          <h3>Skate News: Skateboarding on a New Extreme Frostbite Leg</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor.</p>
          <a href="<?= htmlspecialchars(route_url('blog'), ENT_QUOTES, 'UTF-8') ?>">Read More <i class="fas fa-arrow-right"></i></a>
        </article>

        <article class="article-card">
          <img src="<?= htmlspecialchars(asset_url('images/skatters (2).jpg'), ENT_QUOTES, 'UTF-8') ?>" alt="Rail grind article" loading="lazy" decoding="async">
          <span class="article-tag">Tips &amp; Tricks</span>
          <h3>Why You Need to Boardslide and Grind a Tee Branch</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor.</p>
          <a href="<?= htmlspecialchars(route_url('blog'), ENT_QUOTES, 'UTF-8') ?>">Read More <i class="fas fa-arrow-right"></i></a>
        </article>
      </div>
    </div>
  </section>
</div>
