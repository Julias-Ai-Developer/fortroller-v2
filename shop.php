<?php
if (!defined('APP_RUNNING')) {
    $_GET['route'] = 'shop';
    require __DIR__ . '/index.php';
    return;
}
?>
<div class="page page-shop">
  <div class="page-hero page-hero-shop" data-text="SHOP">
    <div class="page-hero-content">
      <span class="section-tag">PREMIUM GEAR</span>
      <h1>Our <span class="accent">Shop</span></h1>
      <div class="page-crumbs">
        <a href="<?= htmlspecialchars(route_url('home'), ENT_QUOTES, 'UTF-8') ?>">Home</a>
        <span>/</span>
        <span>Shop</span>
      </div>
    </div>
  </div>
  <section class="shop-section section-pad">
    <div class="container">
      <div class="shop-layout">
        <aside class="shop-sidebar">
          <div class="filter-box">
            <h3>Categories</h3>
            <ul class="filter-list" id="shopFilters">
              <li><button class="filter-btn active" onclick="filterProducts('all', this)">All Products</button></li>
              <li><button class="filter-btn" onclick="filterProducts('skateboard', this)">Skateboards</button></li>
              <li><button class="filter-btn" onclick="filterProducts('longboard', this)">Longboards</button></li>
              <li><button class="filter-btn" onclick="filterProducts('wheels', this)">Wheels</button></li>
              <li><button class="filter-btn" onclick="filterProducts('bearings', this)">Bearings</button></li>
              <li><button class="filter-btn" onclick="filterProducts('decks', this)">Decks</button></li>
              <li><button class="filter-btn" onclick="filterProducts('shoes', this)">Skate Shoes</button></li>
              <li><button class="filter-btn" onclick="filterProducts('gear', this)">Protective Gear</button></li>
            </ul>
          </div>
          <div class="filter-box">
            <h3>Price Range</h3>
            <div class="price-range">
              <span>$10</span><input type="range" min="10" max="500" value="500" oninput="this.nextElementSibling.textContent='$'+this.value"><span>$500</span>
            </div>
          </div>
          <div class="filter-box wa-box">
            <i class="fab fa-whatsapp"></i>
            <h4>Need help choosing?</h4>
            <p>Chat with us on WhatsApp</p>
            <a href="https://wa.me/256777281693?text=Hi, I need help choosing skate gear." target="_blank" rel="noopener noreferrer" class="btn-whatsapp">Chat Now</a>
          </div>
        </aside>
        <div class="shop-main">
          <div class="shop-toolbar">
            <span id="productCount">Showing all products</span>
            <select class="sort-select">
              <option>Sort by: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest First</option>
            </select>
          </div>
          <div class="products-grid" id="shopProducts"></div>
        </div>
      </div>
    </div>
  </section>
</div>
