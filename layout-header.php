<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title><?= htmlspecialchars($pageTitle, ENT_QUOTES, 'UTF-8') ?></title>
<meta name="description" content="FORTROLLER is East Africa's premium skate gear destination for boards, wheels, helmets, and street-ready essentials.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bangers&family=Barlow+Condensed:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
<link rel="stylesheet" href="<?= htmlspecialchars(asset_url('styles.css'), ENT_QUOTES, 'UTF-8') ?>">
</head>
<body data-page="<?= htmlspecialchars($currentPage, ENT_QUOTES, 'UTF-8') ?>">

<header class="site-header" id="navbar">
  <div class="container nav-shell">
    <a href="<?= htmlspecialchars(route_url('home'), ENT_QUOTES, 'UTF-8') ?>" class="nav-logo">
      <span class="nav-logo-mark"><i class="fas fa-person-skating"></i></span>
      <span class="nav-logo-text">
        <strong>SKATERS</strong>
        <small>Community Club</small>
      </span>
    </a>
    <ul class="nav-links" id="navLinks">
      <li><a href="<?= htmlspecialchars(route_url('home'), ENT_QUOTES, 'UTF-8') ?>" class="nav-link<?= is_active_page('home') ? ' active' : '' ?>">Home</a></li>
      <li><a href="<?= htmlspecialchars(route_url('about'), ENT_QUOTES, 'UTF-8') ?>" class="nav-link<?= is_active_page('about') ? ' active' : '' ?>">About Us</a></li>
      <li><a href="<?= htmlspecialchars(route_url('team'), ENT_QUOTES, 'UTF-8') ?>" class="nav-link<?= is_active_page('team') ? ' active' : '' ?>">Our Team</a></li>
      <li><a href="<?= htmlspecialchars(route_url('shop'), ENT_QUOTES, 'UTF-8') ?>" class="nav-link<?= is_active_page('shop') ? ' active' : '' ?>">Pricing</a></li>
      <li><a href="<?= htmlspecialchars(route_url('blog'), ENT_QUOTES, 'UTF-8') ?>" class="nav-link<?= is_active_page('blog') ? ' active' : '' ?>">Blog</a></li>
    </ul>
    <div class="nav-actions">
      <a href="<?= htmlspecialchars(route_url('contact'), ENT_QUOTES, 'UTF-8') ?>" class="btn-header-cta">Contact Us</a>
      <button class="hamburger" id="hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>

<main>
