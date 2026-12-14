<?php
/**
 * 적립금(포인트)
 */

// 적립 예정 포인트 : 결제금액(배송비 제외)의 1%
function calc_save_point($pay_amt, $dlv_total)
{
    $base = $pay_amt - $dlv_total;
    if ($base <= 0) {
        return 0;
    }
    return (int)floor($base / 100);
}

/**
 * 사용 포인트 검사
 * 문제 없으면 '' 리턴
 */
function check_use_point($mem, $use_point, $tot_prd_amt)
{
    if ($use_point == 0) {
        return '';
    }
    if ($use_point < 0) {
        return '사용 포인트를 올바르게 입력하세요.';
    }
    if ($mem['point'] < 1000) {
        return '포인트는 1,000점 이상 보유 시 사용할 수 있습니다.';
    }
    if ($use_point % 100 != 0) {
        return '포인트는 100점 단위로 사용할 수 있습니다.';
    }
    if ($use_point > $mem['point']) {
        return '보유 포인트를 초과하였습니다.';
    }
    if ($use_point * 2 > $tot_prd_amt) {
        return '포인트는 상품금액의 50%까지 사용할 수 있습니다.';
    }
    return '';
}

// 포인트 적립/차감 + 이력
function point_add($mem_id, $point, $memo, $ord_id = null)
{
    $mem_id = (int)$mem_id;
    $point = (int)$point;
    if ($point == 0) {
        return;
    }
    db_query("UPDATE member SET point = point + (" . $point . ") WHERE mem_id = " . $mem_id);
    db_query("INSERT INTO point_log (mem_id, point, memo, ord_id, regdate)
              VALUES (" . $mem_id . ", " . $point . ", '" . esc($memo) . "', " . ($ord_id ? (int)$ord_id : 'NULL') . ", NOW())");
}
