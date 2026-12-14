<?php
use PHPUnit\Framework\TestCase;

require_once __DIR__ . '/lib/price.php';

final class PricingTest extends TestCase
{
    public function cases(): Generator
    {
        foreach (['discount', 'delivery', 'save', 'use'] as $rule) {
            $file = fopen(__DIR__ . "/../cases/$rule.csv", 'r');
            $header = fgetcsv($file);
            while (($row = fgetcsv($file)) !== false) {
                $data = array_combine($header, $row);
                yield $data['id'] => [$rule, $data];
            }
            fclose($file);
        }
    }

    /** @dataProvider cases */
    public function testPricing(string $rule, array $d): void
    {
        switch ($rule) {
            case 'discount':
                $actual = calc_grade_dc((int)$d['amount'], $d['grade']);
                break;
            case 'delivery':
                $actual = calc_add_dlv_fee($d['zipcode']);
                break;
            case 'save':
                $actual = calc_save_point((int)$d['pay'], (int)$d['delivery']);
                break;
            case 'use':
                $message = check_use_point(['point' => (int)$d['balance']], (int)$d['use'], (int)$d['total']);
                self::assertSame($d['expected'], $message === '' ? 'OK' : $message);
                return;
            default:
                self::fail($rule);
        }
        self::assertSame((int)$d['expected'], $actual);
    }
}
