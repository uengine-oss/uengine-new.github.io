<?php
require __DIR__.'/../../shop.php';
header('Content-Type: application/json; charset=UTF-8');
$amount = filter_input(INPUT_GET, 'amount', FILTER_VALIDATE_INT, ['options'=>['min_range'=>0,'max_range'=>1000000000]]);
$zip = $_GET['zip'] ?? null;
$grade = $_GET['grade'] ?? 'SILVER';
if ($amount === null || $amount === false || !is_string($zip) || !preg_match('/^[0-9]{5}$/D', $zip)
    || !in_array($grade, ['SILVER','GOLD','VIP'], true)) {
    http_response_code(400);
    echo json_encode(['error'=>'금액과 5자리 우편번호, 회원 등급을 확인하세요.'], JSON_UNESCAPED_UNICODE);
    return;
}
echo json_encode(quote($amount, (int)$zip, $grade), JSON_THROW_ON_ERROR);
