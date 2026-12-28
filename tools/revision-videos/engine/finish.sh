#!/bin/bash
# engine/finish.sh COURSE : check, render and join every module
cd "$(dirname "$0")/.."; C=$1
ids=$(python3 -c "import json;[print('$C/'+t['id']) for m in json.load(open('$C/plan.json'))['modules'] for t in m['topics']]")
echo "$ids" | xargs -P4 -I{} sh -c 'node engine/rv.mjs voice {} >/dev/null; node engine/rv.mjs check {} > /tmp/chk || { echo "CHECK FAIL {}"; node engine/rv.mjs check {} | head -5; }'
echo "$ids" | xargs -P3 -I{} sh -c 'node engine/rv.mjs render {} || node engine/rv.mjs render {} || echo "RENDER FAIL {}"'
for m in $(python3 -c "import json;[print(m['module']) for m in json.load(open('$C/plan.json'))['modules']]"); do node engine/rv.mjs join $C/$m || echo "JOIN FAIL $C/$m"; done
