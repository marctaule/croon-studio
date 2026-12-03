#!/bin/zsh
# Serves the throwaway Croon (8145) and the built Studio site on it (3012).
cd "${0:A:h}"
PHP_CLI_SERVER_WORKERS=6 /Applications/MAMP/bin/php/php8.3.30/bin/php -c "/Library/Application Support/appsolute/MAMP PRO/conf/php8.3.30.ini" -S 127.0.0.1:8145 -t .work/croon .work/croon/bin/dev-router.php >/dev/null 2>&1 &
NUXT_CROON_URL=http://127.0.0.1:8145 PORT=3012 node ../.output/server/index.mjs > .work/site.log 2>&1 &
wait
