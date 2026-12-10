<?php
declare(strict_types=1);

function catalog(): array {
    return json_decode(file_get_contents(__DIR__.'/catalog.json'), true, 512, JSON_THROW_ON_ERROR);
}

function h(string $value): string {
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function start_page(string $title): void {
    header('Content-Type: text/html; charset=UTF-8');
    echo '<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">';
    echo '<title>'.h($title).'</title><style>body{max-width:760px;margin:36px auto;padding:0 16px;font:16px system-ui;line-height:1.55;color:#253043} li{margin:10px 0} a{color:#1748a2}</style>';
    echo '<nav><a href="/product/list.php">가나상사 상품 목록</a></nav><main><h1>'.h($title).'</h1>';
}

function end_page(): void {
    echo '</main></html>';
}

function quote(int $amount, int $zip, string $grade): array {
    $rate = ['SILVER'=>0, 'GOLD'=>3, 'VIP'=>5][$grade] ?? 0;
    $discount = intdiv($amount * $rate, 1000) * 10;
    $subtotal = $amount - $discount;
    $base = $subtotal >= 50000 ? 0 : 3000;
    $additional = 0;
    foreach ([[63000,63644,3000],[23100,23116,5000],[40200,40240,5000],[59766,59790,5000]] as [$low,$high,$fee]) {
        if ($zip >= $low && $zip <= $high) {
            $additional = $fee;
            break;
        }
    }
    return ['amount'=>$amount,'grade_dc'=>$discount,'prd_pay'=>$subtotal,'dlv_fee'=>$base,'add_dlv_fee'=>$additional,'total_dlv'=>$base+$additional,'pay_amt'=>$subtotal+$base+$additional];
}
