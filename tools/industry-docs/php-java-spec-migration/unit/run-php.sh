#!/bin/sh
set -eu
cd "$(dirname "$0")"
tools=$(mktemp -d)
trap 'rm -f "$tools/phpunit.phar" "$tools/xdebug.tgz"; rmdir "$tools"' EXIT
curl -fsSL https://phar.phpunit.de/phpunit-9.6.39.phar -o "$tools/phpunit.phar"
curl -fsSL https://xdebug.org/files/xdebug-3.1.6.tgz -o "$tools/xdebug.tgz"
echo "4c744cafd21b1a1f85f2a05e764fadba001a7e0758e2369fff71748988aa2187  $tools/phpunit.phar" | shasum -a 256 -c -
echo "554eca0b4d5b7b93cb2258fab0b0bd84cc8721e74322a2255c14e137cbcad5d2  $tools/xdebug.tgz" | shasum -a 256 -c -
docker run --rm --network none -v "$tools:/tools:ro" -v "$PWD:/lab:ro" -e XDEBUG_MODE=coverage php:7.4-fpm sh -ec '
  cd /tmp
  tar xzf /tools/xdebug.tgz
  cd xdebug-3.1.6
  phpize >/dev/null
  ./configure >/dev/null
  make -j2 >/dev/null
  extension=$PWD/modules/xdebug.so
  cd /lab
  php -dmemory_limit=768M -dzend_extension="$extension" /tools/phpunit.phar --do-not-cache-result --coverage-filter php/lib --coverage-text php/PricingTest.php
  php -dmemory_limit=768M -dzend_extension="$extension" /tools/phpunit.phar --do-not-cache-result --bootstrap php/branches.php php/PricingTest.php
'
