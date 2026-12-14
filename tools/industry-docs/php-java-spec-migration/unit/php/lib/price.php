<?php
/**
 * 주문 금액 계산
 * 2015.09 등급할인 추가
 * 2017.07 배송비 3,000원으로 변경
 * 2020.03 첫구매 쿠폰 (마케팅팀 요청)
 */
include_once dirname(__FILE__) . '/point.php';

// 등급별 할인율(%)
function get_grade_rate($grade)
{
    switch ($grade) {
        case 'VIP':
            return 5;
        case 'GOLD':
            return 3;
        case 'SILVER':
        default:
            return 0;
    }
}

// 등급할인 금액 (10원 미만 버림)
function calc_grade_dc($prd_amt, $grade)
{
    $rate = get_grade_rate($grade);
    if ($rate == 0) {
        return 0;
    }
    return (int)(floor($prd_amt * $rate / 1000) * 10);
}

// 배송지역 구분
function get_dlv_area($zipcode)
{
    $zip = (int)preg_replace('/[^0-9]/', '', $zipcode);

    // 제주
    if ($zip >= 63000 && $zip <= 63644) {
        return 'JEJU';
    }
    // 도서산간 (옹진, 울릉, 여수 섬지역)
    if (($zip >= 23100 && $zip <= 23116)
        || ($zip >= 40200 && $zip <= 40240)
        || ($zip >= 59766 && $zip <= 59790)) {
        return 'ISLAND';
    }
    return 'NORMAL';
}

// 기본 배송비
function calc_dlv_fee($amount)
{
    global $cfg_dlv_fee, $cfg_free_dlv_amt;

    if ($amount >= $cfg_free_dlv_amt) {
        return 0;
    }
    return $cfg_dlv_fee;
}

// 지역 추가배송비
function calc_add_dlv_fee($zipcode)
{
    $area = get_dlv_area($zipcode);
    if ($area == 'JEJU') {
        return 3000;
    } else if ($area == 'ISLAND') {
        return 5000;
    }
    return 0;
}

function is_first_order($mem_id)
{
    $cnt = db_count("SELECT COUNT(*) FROM orders WHERE mem_id = " . (int)$mem_id);
    return $cnt == 0;
}

/**
 * 주문금액 계산
 * $items : cart_list() 결과
 */
function calc_order($items, $mem, $zipcode, $use_point = 0)
{
    $r = array();

    $tot = 0;
    foreach ($items as $it) {
        $tot += $it['price'] * $it['qty'];
    }
    $r['tot_prd_amt']  = $tot;
    $r['grade_dc_amt'] = calc_grade_dc($tot, $mem['grade']);

    $prd_pay = $r['tot_prd_amt'] - $r['grade_dc_amt'];

    $r['dlv_fee']     = calc_dlv_fee($prd_pay);
    $r['add_dlv_fee'] = calc_add_dlv_fee($zipcode);
    $r['use_point']   = (int)$use_point;

    // 첫구매 쿠폰
    $r['coupon_amt'] = 0;
    $pay = $prd_pay + $r['dlv_fee'] + $r['add_dlv_fee'] - $r['use_point'];
    if (is_first_order($mem['mem_id']) && $pay >= 10000) {
        $r['coupon_amt'] = 2000;
    }

    $r['pay_amt']    = $pay - $r['coupon_amt'];
    $r['save_point'] = calc_save_point($r['pay_amt'], $r['dlv_fee'] + $r['add_dlv_fee']);

    return $r;
}
