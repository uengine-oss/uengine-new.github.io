<?php
// Run separately from PHPUnit's own coverage collector.
xdebug_set_filter(XDEBUG_FILTER_CODE_COVERAGE, XDEBUG_PATH_INCLUDE, [__DIR__ . "/lib/"]);
xdebug_start_code_coverage(XDEBUG_CC_UNUSED | XDEBUG_CC_DEAD_CODE | XDEBUG_CC_BRANCH_CHECK);
register_shutdown_function(function () {
    $files = xdebug_get_code_coverage();
    xdebug_stop_code_coverage();
    $covered = $total = 0;
    foreach (glob(__DIR__ . '/lib/*.php') as $file) {
        foreach ($files[$file]['functions'] as $name => $fn) {
            $hit = $count = 0;
            foreach ($fn['branches'] as $block) {
                if (count($block['out'] ?? []) < 2) {
                    continue;
                }
                foreach ($block['out_hit'] as $taken) {
                    $count++;
                    $hit += (int)(bool)$taken;
                }
            }
            printf("%s %d/%d\n", $name, $hit, $count);
            $covered += $hit;
            $total += $count;
        }
    }
    printf("Conditional edges %d/%d\n", $covered, $total);
});
