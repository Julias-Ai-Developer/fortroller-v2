<?php
declare(strict_types=1);

const APP_RUNNING = true;

$siteName = 'FORTROLLER';
$pageTitles = [
    'home' => $siteName . ' - Premium Skate Gear',
    'shop' => 'Shop | ' . $siteName,
    'about' => 'About | ' . $siteName,
    'team' => 'Our Team | ' . $siteName,
    'gallery' => 'Gallery | ' . $siteName,
    'blog' => 'Blog | ' . $siteName,
    'contact' => 'Contact | ' . $siteName,
    '404' => 'Page Not Found | ' . $siteName,
];

$routes = [
    'home' => __DIR__ . '/home.php',
    'shop' => __DIR__ . '/shop.php',
    'about' => __DIR__ . '/about.php',
    'team' => __DIR__ . '/team.php',
    'gallery' => __DIR__ . '/gallery.php',
    'blog' => __DIR__ . '/blog.php',
    'contact' => __DIR__ . '/contact.php',
];

$basePath = str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? ''));
$basePath = rtrim($basePath, '/.');

$route = strtolower(trim((string) ($_GET['route'] ?? ''), '/'));
$currentPage = $route === '' ? 'home' : $route;

if (!isset($routes[$currentPage])) {
    http_response_code(404);
    $currentPage = '404';
    $pageFile = __DIR__ . '/404.php';
} else {
    $pageFile = $routes[$currentPage];
}

$pageTitle = $pageTitles[$currentPage] ?? ($siteName . ' - Premium Skate Gear');
$aboutPages = ['about', 'team', 'gallery'];

function app_url(string $path = ''): string
{
    global $basePath;

    $normalized = ltrim($path, '/');

    if ($normalized === '') {
        return $basePath === '' ? '/' : $basePath . '/';
    }

    return ($basePath === '' ? '' : $basePath) . '/' . $normalized;
}

function route_url(string $page): string
{
    if ($page === 'home') {
        return app_url();
    }

    return app_url($page);
}

function asset_url(string $path): string
{
    return app_url($path);
}

function is_active_page(string $page): bool
{
    global $currentPage;

    return $currentPage === $page;
}

function is_active_group(array $pages): bool
{
    global $currentPage;

    return in_array($currentPage, $pages, true);
}

require __DIR__ . '/layout-header.php';
require $pageFile;
require __DIR__ . '/layout-footer.php';
