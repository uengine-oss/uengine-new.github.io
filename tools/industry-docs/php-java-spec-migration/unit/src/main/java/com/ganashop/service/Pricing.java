package com.ganashop.service;

/** 주문 금액 산식(원본 lib/price.php, lib/point.php). 결제 화면·접수·견적 API 가 함께 쓴다. */
public final class Pricing {
    public static final int DELIVERY_FEE = 3000;
    public static final int FREE_DELIVERY_AMOUNT = 50000;
    private static final int COUPON = 2000;
    private static final int COUPON_MIN_PAY = 10000;

    private Pricing() {}

    public record Quote(long totPrdAmt, long gradeDcAmt, long prdPay, long dlvFee, long addDlvFee,
                        long usePoint, long couponAmt, long payAmt) {
        public long totalDlv() {
            return dlvFee + addDlvFee;
        }
    }

    public static int gradeRate(String grade) {
        return "VIP".equals(grade) ? 5 : "GOLD".equals(grade) ? 3 : 0;
    }

    /** 10원 미만 버림. */
    public static long gradeDiscount(long amount, String grade) {
        return Math.floorDiv(amount * gradeRate(grade), 1000L) * 10;
    }

    public static long additionalDeliveryFee(String zipcode) {
        String digits = zipcode.replaceAll("[^0-9]", "");
        long zip = digits.isEmpty() ? 0 : digits.length() > 9 ? Long.MAX_VALUE : Long.parseLong(digits);
        if (zip >= 63000 && zip <= 63644) {
            return 3000;
        }
        if ((zip >= 23100 && zip <= 23116) || (zip >= 40200 && zip <= 40240) || (zip >= 59766 && zip <= 59790)) {
            return 5000;
        }
        return 0;
    }

    public static Quote quote(long total, String grade, String zipcode, long usePoint, boolean firstOrder) {
        long discount = gradeDiscount(total, grade);
        long prdPay = total - discount;
        long fee = prdPay >= FREE_DELIVERY_AMOUNT ? 0 : DELIVERY_FEE;
        long additional = additionalDeliveryFee(zipcode);
        long pay = prdPay + fee + additional - usePoint;
        long coupon = firstOrder && pay >= COUPON_MIN_PAY ? COUPON : 0;
        return new Quote(total, discount, prdPay, fee, additional, usePoint, coupon, pay - coupon);
    }

    public static long savePoint(long payAmount, long deliveryTotal) {
        return Math.max(0, payAmount - deliveryTotal) / 100;
    }

    /** 문제가 없으면 null. */
    public static String checkUsePoint(long memberPoint, long usePoint, long totPrdAmt) {
        if (usePoint == 0) {
            return null;
        }
        if (usePoint < 0) {
            return "사용 포인트를 올바르게 입력하세요.";
        }
        if (memberPoint < 1000) {
            return "포인트는 1,000점 이상 보유 시 사용할 수 있습니다.";
        }
        if (usePoint % 100 != 0) {
            return "포인트는 100점 단위로 사용할 수 있습니다.";
        }
        if (usePoint > memberPoint) {
            return "보유 포인트를 초과하였습니다.";
        }
        if (usePoint * 2 > totPrdAmt) {
            return "포인트는 상품금액의 50%까지 사용할 수 있습니다.";
        }
        return null;
    }
}
