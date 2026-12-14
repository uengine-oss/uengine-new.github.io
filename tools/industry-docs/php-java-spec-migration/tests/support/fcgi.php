<?php
// php-fpm(웹 SAPI)에 FastCGI 로 직접 스크립트를 실행시킨다. 인자: 컨테이너 안의 스크립트 경로.
// cron/ 은 웹 루트 밖이라 HTTP 로는 "웹에서 호출" 상황을 만들 수 없어서 필요하다.
function rec($type, $body) { return pack('CCnnCC', 1, $type, 1, strlen($body), 0, 0) . $body; }
function pair($k, $v) { return chr(strlen($k)) . chr(strlen($v)) . $k . $v; }
$script = $argv[1];
$params = pair('SCRIPT_FILENAME', $script) . pair('REQUEST_METHOD', 'GET') . pair('SCRIPT_NAME', '/x.php');
$sock = fsockopen('127.0.0.1', 9000);
fwrite($sock, rec(1, pack('nCa5', 1, 0, '')) . rec(4, $params) . rec(4, '') . rec(5, ''));
$out = '';
while (strlen($head = stream_get_contents($sock, 8)) == 8) {
    $h = unpack('Cv/Ctype/nid/nlen/Cpad/Cr', $head);
    $body = $h['len'] ? stream_get_contents($sock, $h['len']) : '';
    if ($h['pad']) stream_get_contents($sock, $h['pad']);
    if ($h['type'] == 6) $out .= $body;
    if ($h['type'] == 3) break;
}
$parts = explode("\r\n\r\n", $out, 2);
echo isset($parts[1]) ? $parts[1] : $out;
