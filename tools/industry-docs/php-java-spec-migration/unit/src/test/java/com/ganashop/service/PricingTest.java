package com.ganashop.service;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvFileSource;
import static org.junit.jupiter.api.Assertions.assertEquals;

class PricingTest {
    @ParameterizedTest(name = "{0}")
    @CsvFileSource(files = "cases/discount.csv", numLinesToSkip = 1)
    void discount(String id, long amount, String grade, long expected) {
        assertEquals(expected, Pricing.gradeDiscount(amount, grade), id);
    }

    @ParameterizedTest(name = "{0}")
    @CsvFileSource(files = "cases/delivery.csv", numLinesToSkip = 1)
    void delivery(String id, String zipcode, long expected) {
        assertEquals(expected, Pricing.additionalDeliveryFee(zipcode), id);
    }

    @ParameterizedTest(name = "{0}")
    @CsvFileSource(files = "cases/save.csv", numLinesToSkip = 1)
    void save(String id, long pay, long delivery, long expected) {
        assertEquals(expected, Pricing.savePoint(pay, delivery), id);
    }

    @ParameterizedTest(name = "{0}")
    @CsvFileSource(files = "cases/use.csv", numLinesToSkip = 1)
    void use(String id, long balance, long use, long total, String expected) {
        String message = Pricing.checkUsePoint(balance, use, total);
        assertEquals(expected, message == null ? "OK" : message, id);
    }
}
