<?php
require __DIR__.'/../../shop.php';
$products = catalog();
usort($products, static fn(array $a, array $b): int => [($a['stock'] === 0), $a['id']] <=> [($b['stock'] === 0), $b['id']]);
start_page('전체상품');
echo '<p>상품 '.count($products).'개</p><ul>';
foreach ($products as $product) {
    echo '<li><a href="/product/view.php?id='.$product['id'].'">'.h($product['name']).'</a> · '.number_format($product['price']).'원';
    if ($product['stock'] === 0) echo ' · 품절';
    echo '</li>';
}
echo '</ul>';
end_page();
