<?php
if (!defined('APP_RUNNING')) {
    $_GET['route'] = 'contact';
    require __DIR__ . '/index.php';
    return;
}
?>
<div class="page page-contact">
  <div class="page-hero page-hero-contact" data-text="CONTACT">
    <div class="page-hero-content">
      <span class="section-tag">GET IN TOUCH</span>
      <h1>Contact <span class="accent">Us</span></h1>
      <div class="page-crumbs">
        <a href="<?= htmlspecialchars(route_url('home'), ENT_QUOTES, 'UTF-8') ?>">Home</a>
        <span>/</span>
        <span>Contact Us</span>
      </div>
    </div>
  </div>
  <section class="contact-section section-pad">
    <div class="container">
      <div class="contact-grid">
        <div class="contact-info">
          <h3>Let's Connect</h3>
          <div class="contact-item">
            <div class="ci-icon"><i class="fas fa-map-marker-alt"></i></div>
            <div>
              <h4>Address</h4>
              <p>Plot 45, Kampala Road, Kampala, Uganda</p>
            </div>
          </div>
          <div class="contact-item">
            <div class="ci-icon"><i class="fas fa-phone"></i></div>
            <div>
              <h4>Phone</h4>
              <p>+256 777 281 693</p>
            </div>
          </div>
          <div class="contact-item">
            <div class="ci-icon"><i class="fas fa-envelope"></i></div>
            <div>
              <h4>Email</h4>
              <p>info@FORTROLLER.com</p>
            </div>
          </div>
          <div class="contact-item">
            <div class="ci-icon"><i class="fas fa-clock"></i></div>
            <div>
              <h4>Business Hours</h4>
              <p>Mon - Sat: 9:00 AM - 7:00 PM<br>Sunday: 10:00 AM - 5:00 PM</p>
            </div>
          </div>
          <div class="contact-socials">
            <a href="#"><i class="fab fa-facebook-f"></i></a>
            <a href="#"><i class="fab fa-instagram"></i></a>
            <a href="#"><i class="fab fa-tiktok"></i></a>
            <a href="https://wa.me/256777281693" target="_blank" rel="noopener noreferrer"><i class="fab fa-whatsapp"></i></a>
          </div>
        </div>
        <div class="contact-form-wrap">
          <h3>Send a Message</h3>
          <form class="contact-form" onsubmit="submitForm(event)">
            <div class="form-row">
              <div class="form-group">
                <label>Your Name</label>
                <input type="text" placeholder="John Doe" required>
              </div>
              <div class="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="john@example.com" required>
              </div>
            </div>
            <div class="form-group">
              <label>Phone Number</label>
              <input type="tel" placeholder="+256 777 281 693">
            </div>
            <div class="form-group">
              <label>Message</label>
              <textarea rows="5" placeholder="Tell us how we can help..." required></textarea>
            </div>
            <button type="submit" class="btn-primary">Send Message <i class="fas fa-paper-plane"></i></button>
          </form>
        </div>
      </div>
      <div class="map-section">
        <h3>Find Us</h3>
        <div class="map-wrapper">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.757454530001!2d32.5820!3d0.3163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dbc0f90b78767%3A0xd498def7b3534f01!2sKampala%20Road%2C%20Kampala%2C%20Uganda!5e0!3m2!1sen!2sug!4v1620000000000" width="100%" height="400" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
        </div>
      </div>
    </div>
  </section>
</div>
