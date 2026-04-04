</main>

<footer class="footer">
  <div class="footer-overlay"></div>
  <div class="container footer-grid">
    <div class="footer-brand">
      <a href="<?= htmlspecialchars(route_url('home'), ENT_QUOTES, 'UTF-8') ?>" class="footer-logo">
        <span class="nav-logo-mark"><i class="fas fa-person-skating"></i></span>
        <span class="nav-logo-text">
          <strong>SKATERS</strong>
          <small>Community Club</small>
        </span>
      </a>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. We help riders learn faster, ride safer, and stay close to the culture.</p>
      <div class="footer-contact-mini">
        <p><i class="fas fa-map-marker-alt"></i> 15 Nasser Road, Kampala, Uganda</p>
        <p><i class="fas fa-envelope"></i> info@FORTROLLER.com</p>
        <p><i class="fas fa-phone"></i> +256 777 281 693</p>
      </div>
    </div>

    <div class="footer-links">
      <h4>Quick Links</h4>
      <ul>
        <li><a href="<?= htmlspecialchars(route_url('about'), ENT_QUOTES, 'UTF-8') ?>">About Us</a></li>
        <li><a href="<?= htmlspecialchars(route_url('shop'), ENT_QUOTES, 'UTF-8') ?>">Services</a></li>
        <li><a href="<?= htmlspecialchars(route_url('team'), ENT_QUOTES, 'UTF-8') ?>">Our Team</a></li>
        <li><a href="<?= htmlspecialchars(route_url('shop'), ENT_QUOTES, 'UTF-8') ?>">Pricing</a></li>
        <li><a href="<?= htmlspecialchars(route_url('contact'), ENT_QUOTES, 'UTF-8') ?>">Contact</a></li>
      </ul>
    </div>

    <div class="footer-links">
      <h4>Useful Links</h4>
      <ul>
        <li><a href="<?= htmlspecialchars(route_url('shop'), ENT_QUOTES, 'UTF-8') ?>">Privacy Policy</a></li>
        <li><a href="<?= htmlspecialchars(route_url('contact'), ENT_QUOTES, 'UTF-8') ?>">Terms &amp; Conditions</a></li>
        <li><a href="<?= htmlspecialchars(route_url('gallery'), ENT_QUOTES, 'UTF-8') ?>">Photo Gallery</a></li>
        <li><a href="<?= htmlspecialchars(route_url('blog'), ENT_QUOTES, 'UTF-8') ?>">Support</a></li>
        <li><a href="<?= htmlspecialchars(route_url('blog'), ENT_QUOTES, 'UTF-8') ?>">FAQ</a></li>
      </ul>
    </div>

    <div class="footer-newsletter">
      <h4>Newsletter</h4>
      <form class="newsletter-form" onsubmit="subscribeNewsletter(event)">
        <input type="email" placeholder="Your Email Address">
        <button type="submit">Send</button>
      </form>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Stay close to community drops and new sessions.</p>
      <div class="footer-socials">
        <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
        <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
        <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
        <a href="#" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <div class="container footer-bottom-inner">
      <p>Skateboard Community &amp; School. Training that feels like belonging.</p>
      <p>Copyright &copy; 2025. All rights reserved.</p>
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
