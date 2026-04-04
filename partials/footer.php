</main>

<footer class="footer">
  <div class="footer-top">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-logo">FORT<span>ROLLER</span></div>
          <p>East Africa's premier skate gear destination. Built for real skaters, by real skaters since 2017.</p>
          <div class="footer-socials">
            <a href="#"><i class="fab fa-facebook-f"></i></a>
            <a href="#"><i class="fab fa-instagram"></i></a>
            <a href="#"><i class="fab fa-tiktok"></i></a>
            <a href="#"><i class="fab fa-youtube"></i></a>
            <a href="https://wa.me/256777281693" target="_blank" rel="noopener noreferrer"><i class="fab fa-whatsapp"></i></a>
          </div>
        </div>
        <div class="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="<?= htmlspecialchars(route_url('home'), ENT_QUOTES, 'UTF-8') ?>" class="<?= is_active_page('home') ? 'active' : '' ?>">Home</a></li>
            <li><a href="<?= htmlspecialchars(route_url('shop'), ENT_QUOTES, 'UTF-8') ?>" class="<?= is_active_page('shop') ? 'active' : '' ?>">Shop</a></li>
            <li><a href="<?= htmlspecialchars(route_url('about'), ENT_QUOTES, 'UTF-8') ?>" class="<?= is_active_page('about') ? 'active' : '' ?>">About Us</a></li>
            <li><a href="<?= htmlspecialchars(route_url('team'), ENT_QUOTES, 'UTF-8') ?>" class="<?= is_active_page('team') ? 'active' : '' ?>">Our Team</a></li>
            <li><a href="<?= htmlspecialchars(route_url('gallery'), ENT_QUOTES, 'UTF-8') ?>" class="<?= is_active_page('gallery') ? 'active' : '' ?>">Gallery</a></li>
            <li><a href="<?= htmlspecialchars(route_url('blog'), ENT_QUOTES, 'UTF-8') ?>" class="<?= is_active_page('blog') ? 'active' : '' ?>">Blog</a></li>
            <li><a href="<?= htmlspecialchars(route_url('contact'), ENT_QUOTES, 'UTF-8') ?>" class="<?= is_active_page('contact') ? 'active' : '' ?>">Contact</a></li>
          </ul>
        </div>
        <div class="footer-links">
          <h4>Categories</h4>
          <ul>
            <li><a href="<?= htmlspecialchars(route_url('shop'), ENT_QUOTES, 'UTF-8') ?>">Skateboards</a></li>
            <li><a href="<?= htmlspecialchars(route_url('shop'), ENT_QUOTES, 'UTF-8') ?>">Longboards</a></li>
            <li><a href="<?= htmlspecialchars(route_url('shop'), ENT_QUOTES, 'UTF-8') ?>">Protective Gear</a></li>
            <li><a href="<?= htmlspecialchars(route_url('shop'), ENT_QUOTES, 'UTF-8') ?>">Wheels &amp; Bearings</a></li>
            <li><a href="<?= htmlspecialchars(route_url('shop'), ENT_QUOTES, 'UTF-8') ?>">Skate Shoes</a></li>
            <li><a href="<?= htmlspecialchars(route_url('shop'), ENT_QUOTES, 'UTF-8') ?>">Accessories</a></li>
          </ul>
        </div>
        <div class="footer-newsletter">
          <h4>Newsletter</h4>
          <p>Get skate tips, new arrivals &amp; exclusive deals straight to your inbox.</p>
          <form class="newsletter-form" onsubmit="subscribeNewsletter(event)">
            <input type="email" placeholder="Your email address">
            <button type="submit"><i class="fas fa-arrow-right"></i></button>
          </form>
          <div class="footer-contact-mini">
            <p><i class="fas fa-phone"></i> +256 777 281 693</p>
            <p><i class="fas fa-envelope"></i> info@FORTROLLER.com</p>
            <p><i class="fas fa-map-marker-alt"></i> Kampala, Uganda</p>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <div class="container">
      <p>&copy; 2025 FORTROLLER. All rights reserved. | Designed with <i class="fas fa-heart" style="color:#25D366"></i> for skaters.</p>
    </div>
  </div>
</footer>

<a href="https://wa.me/256777281693?text=Hello, I'm interested in your skate gear!" target="_blank" rel="noopener noreferrer" class="floating-wa" id="floatingWa" aria-label="WhatsApp">
  <span class="wa-icon"><i class="fab fa-whatsapp"></i></span>
</a>

<button class="scroll-top" id="scrollTop" onclick="scrollToTop()" aria-label="Scroll to top">
  <i class="fas fa-chevron-up"></i>
</button>

<div class="toast" id="toast"></div>

<script src="<?= htmlspecialchars(asset_url('script.js'), ENT_QUOTES, 'UTF-8') ?>"></script>
</body>
</html>
