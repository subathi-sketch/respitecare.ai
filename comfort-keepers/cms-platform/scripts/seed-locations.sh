#!/bin/bash
# Seed all 15 canonical Locations into WP via REST+GraphQL+JWT.
#
# Strategy per record:
#   1. If WP has it (by slug): use that ID.
#   2. Else: GraphQL createLocation → capture new ID.
#   3. PUT /wp-json/wp/v2/locations/{id} with { title, acf: {...} }.
#
# Reads canonical data from /tmp/canonical-locations.json.

set -euo pipefail
cd "$(dirname "$0")/../home/karthik/code/wigoh_ms/comfort-keepers/cms-platform" 2>/dev/null \
  || cd /home/karthik/code/wigoh_ms/comfort-keepers/cms-platform

TOKEN_FILE=.wp-author-token
REST="https://www.blog.aimarketingtechnology.com/wp-json/wp/v2/locations"
GQL="https://www.blog.aimarketingtechnology.com/graphql"

# Ensure fresh token
scripts/wp-author.sh gql '{"query":"{ viewer { databaseId } }"}' > /dev/null
TOKEN=$(cat $TOKEN_FILE)

# Build slug -> existing-id map.
mapfile -t EXISTING < <(curl -s -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' "$GQL" \
  -d '{"query":"{ locations(first:100){ nodes { databaseId slug } } }"}' \
  | python3 -c "
import json,sys
d=json.loads(sys.stdin.read())
for n in d['data']['locations']['nodes']:
  print(f\"{n['slug']}:{n['databaseId']}\")")

declare -A SLUG_TO_ID
for entry in "${EXISTING[@]}"; do
  SLUG_TO_ID["${entry%:*}"]="${entry#*:}"
done

python3 - <<'PY'
import json, os, sys, subprocess

with open('/tmp/canonical-locations.json') as f:
    records = json.load(f)

token = open('.wp-author-token').read().strip()
REST = 'https://www.blog.aimarketingtechnology.com/wp-json/wp/v2/locations'
GQL = 'https://www.blog.aimarketingtechnology.com/graphql'

def curl_json(method, url, body=None):
    cmd = ['curl', '-sX', method, url,
           '-H', f'Authorization: Bearer {token}',
           '-H', 'Content-Type: application/json']
    if body is not None:
        cmd += ['-d', json.dumps(body)]
    r = subprocess.run(cmd, capture_output=True, text=True)
    try: return json.loads(r.stdout)
    except: return {'_raw': r.stdout, '_err': r.stderr}

# Fetch existing slug→id map fresh
existing = curl_json('POST', GQL, {'query':'{ locations(first:100){ nodes { databaseId slug } } }'})
slug_to_id = {n['slug']: n['databaseId'] for n in existing['data']['locations']['nodes']}

for rec in records:
    slug = rec['slug']
    title = rec.get('metaTitlePrefix') or rec.get('city') or slug

    if slug in slug_to_id:
        post_id = slug_to_id[slug]
        action = 'UPDATE'
    else:
        # Create via GraphQL
        m = {'query': 'mutation($input: CreateLocationInput!) { createLocation(input: $input) { location { databaseId } } }',
             'variables': {'input': {'title': title, 'slug': slug, 'status': 'PUBLISH'}}}
        out = curl_json('POST', GQL, m)
        try:
            post_id = out['data']['createLocation']['location']['databaseId']
        except Exception:
            print(f'  CREATE FAILED {slug}: {out}')
            continue
        action = 'CREATE'

    # Write title + ACF via REST
    body = {
        'title': title,
        'acf': {
            'location_slug': slug,
            'city': rec.get('city',''),
            'state': rec.get('state',''),
            'state_abbreviation': rec.get('stateAbbr',''),
            'phone': rec.get('phone',''),
            'street_address': rec.get('streetAddress',''),
            'address_locality': rec.get('addressLocality',''),
            'address_region': rec.get('addressRegion',''),
            'postal_code': rec.get('postalCode',''),
            'external_link': rec.get('externalLink',''),
            'chatbot_id': rec.get('chatbotId',''),
            'seo_keywords': rec.get('keywords',''),
            'meta_title_prefix': rec.get('metaTitlePrefix',''),
        },
    }
    out = curl_json('POST', f'{REST}/{post_id}', body)
    if 'code' in out:
        print(f'  {action} FAIL {slug} (id={post_id}): {out.get("code")} - {out.get("message")} :: {out.get("data",{}).get("params")}')
    else:
        a = out.get('acf') or {}
        print(f'  {action} OK   {slug:18} id={post_id:<4} city={a.get("city","?"):28} phone={a.get("phone","?")}')
PY
