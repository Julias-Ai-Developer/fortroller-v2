<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title><?= htmlspecialchars($pageTitle, ENT_QUOTES, 'UTF-8') ?></title>
<meta name="description" content="FORTROLLER is East Africa's premium skate gear destination for boards, wheels, helmets, and street-ready essentials.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
<link rel="stylesheet" href="<?= htmlspecialchars(asset_url('styles.css'), ENT_QUOTES, 'UTF-8') ?>">
</head>
<body data-page="<?= htmlspecialchars($currentPage, ENT_QUOTES, 'UTF-8') ?>">

<div class="topbar">
  <div class="topbar-inner">
    <div class="topbar-left">
      <a href="mailto:info@FORTROLLER.com"><i class="fas fa-envelope"></i> info@FORTROLLER.com</a>
      <a href="tel:+256777281693"><i class="fas fa-phone"></i> +256 777 281 693</a>
      <span><i class="fas fa-map-marker-alt"></i> Kampala, Uganda</span>
    </div>
    <div class="topbar-right">
      <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
      <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
      <a href="#" aria-label="TikTok"><i class="fab fa-tiktok"></i></a>
      <a href="#" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
    </div>
  </div>
</div>

<nav class="navbar" id="navbar">
  <div class="nav-inner">
    <a href="<?= htmlspecialchars(route_url('home'), ENT_QUOTES, 'UTF-8') ?>" class="nav-logo">FORT<span>ROLLER</span></a>
    <ul class="nav-links" id="navLinks">
      <li><a href="<?= htmlspecialchars(route_url('home'), ENT_QUOTES, 'UTF-8') ?>" class="nav-link<?= is_active_page('home') ? ' active' : '' ?>">Home</a></li>
      <li><a href="<?= htmlspecialchars(route_url('shop'), ENT_QUOTES, 'UTF-8') ?>" class="nav-link<?= is_active_page('shop') ? ' active' : '' ?>">Shop</a></li>
      <li class="dropdown">
        <a href="<?= htmlspecialchars(route_url('about'), ENT_QUOTES, 'UTF-8') ?>" class="nav-link<?= is_active_group($aboutPages) ? ' active' : '' ?>">About <i class="fas fa-chevron-down"></i></a>
        <ul class="dropdown-menu">
          <li><a href="<?= htmlspecialchars(route_url('about'), ENT_QUOTES, 'UTF-8') ?>" class="<?= is_active_page('about') ? 'active' : '' ?>">About Us</a></li>
          <li><a href="<?= htmlspecialchars(route_url('team'), ENT_QUOTES, 'UTF-8') ?>" class="<?= is_active_page('team') ? 'active' : '' ?>">Our Team</a></li>
          <li><a href="<?= htmlspecialchars(route_url('gallery'), ENT_QUOTES, 'UTF-8') ?>" class="<?= is_active_page('gallery') ? 'active' : '' ?>">Gallery</a></li>
        </ul>
      </li>
      <li><a href="<?= htmlspecialchars(route_url('blog'), ENT_QUOTES, 'UTF-8') ?>" class="nav-link<?= is_active_page('blog') ? ' active' : '' ?>">Blog</a></li>
      <li><a href="<?= htmlspecialchars(route_url('contact'), ENT_QUOTES, 'UTF-8') ?>" class="nav-link<?= is_active_page('contact') ? ' active' : '' ?>">Contact</a></li>
    </ul>
    <div class="nav-actions">
      <a href="https://wa.me/256777281693" target="_blank" rel="noopener noreferrer" class="btn-whatsapp-nav"><i class="fab fa-whatsapp"></i> Order Now</a>
      <button class="hamburger" id="hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</nav>

<main>
