<?php
require __DIR__.'/../../shop.php';
$id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);
foreach (catalog() as $product) {
    if ($product['id'] !== $id) continue;
    start_page($product['name']);
    echo '<p>'.number_format($product['price']).'원</p><p>재고 '.$product['stock'].'개</p>';
    echo '<p><a href="/api/shipping_fee.php?amount='.$product['price'].'&amp;zip=63000">제주 배송비 응답 보기</a></p>';
    end_page();
    return;
}
http_response_code(404);
start_page('상품을 찾을 수 없습니다');
end_page();
