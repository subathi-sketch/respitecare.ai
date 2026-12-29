#!/usr/bin/env bash
# JWT-authenticated thin curl wrapper for WordPress writes (both REST and
# GraphQL). Reads credentials from .env.local, mints a JWT via WPGraphQL's
# `login` mutation, caches it in .wp-author-token, and reuses it until it
# expires (then re-mints).
#
# Usage:
#   scripts/wp-author.sh rest GET '/wp-json/wp/v2/blog_topic?per_page=50'
#   scripts/wp-author.sh rest POST '/wp-json/wp/v2/blog_post' '{"title":"x","status":"draft"}'
#   scripts/wp-author.sh rest POST '/wp-json/wp/v2/blog_post/916' '{"blog_topic":[150]}'
#   scripts/wp-author.sh gql '{"query":"{ viewer { name } }"}'
#   scripts/wp-author.sh gql '{"query":"mutation U($i:UpdateBlogPostInput!){ updateBlogPost(input:$i){blogPost{id title}}}","variables":{"i":{"id":"...","title":"new"}}}'
#   scripts/wp-author.sh login                # force-refresh the cached token
#   scripts/wp-author.sh whoami               # print the authenticated user

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TOKEN_FILE="$ROOT/.wp-author-token"

# Load .env.local if present
if [ -f "$ROOT/.env.local" ]; then
  # shellcheck disable=SC1090
  set -a; . "$ROOT/.env.local"; set +a
fi

: "${WP_GRAPHQL_ENDPOINT:?WP_GRAPHQL_ENDPOINT required (see .env.example)}"
: "${WP_REST_ORIGIN:?WP_REST_ORIGIN required (see .env.example)}"

mint_token() {
  : "${WP_API_USER:?WP_API_USER required to mint a JWT}"
  : "${WP_API_PASS:?WP_API_PASS required to mint a JWT}"
  local payload
  payload=$(
    python3 -c '
import json, os, sys
print(json.dumps({
    "query": "mutation Login($u:String!,$p:String!){login(input:{username:$u,password:$p}){authToken refreshToken}}",
    "variables": {"u": os.environ["WP_API_USER"], "p": os.environ["WP_API_PASS"]},
}))'
  )
  local resp
  resp=$(curl -sS -X POST "$WP_GRAPHQL_ENDPOINT" \
    -H 'Content-Type: application/json' \
    -d "$payload")
  echo "$resp" | python3 -c '
import json, sys
d = json.load(sys.stdin)
err = d.get("errors")
if err:
    print("JWT login failed:", json.dumps(err), file=sys.stderr)
    sys.exit(1)
tok = d["data"]["login"]["authToken"]
print(tok, end="")
' > "$TOKEN_FILE"
  chmod 600 "$TOKEN_FILE"
  echo "minted new JWT to $TOKEN_FILE" >&2
}

# JWT payload is base64-encoded `header.payload.signature`. The middle part has
# the exp claim. We mint on every call if the cached token is missing or has
# <30s left — keeps things simple without external libs.
token_valid() {
  [ -f "$TOKEN_FILE" ] || return 1
  local jwt exp now
  jwt=$(cat "$TOKEN_FILE")
  exp=$(echo "$jwt" | cut -d. -f2 | python3 -c '
import base64, json, sys
seg = sys.stdin.read().strip()
# Pad base64
seg += "=" * (-len(seg) % 4)
data = json.loads(base64.urlsafe_b64decode(seg))
print(data.get("exp", 0))
' 2>/dev/null || echo 0)
  now=$(date +%s)
  [ "$((exp - now))" -gt 30 ]
}

ensure_token() {
  if token_valid; then return 0; fi
  mint_token
}

cmd="${1:-help}"
shift || true

case "$cmd" in
  login)
    rm -f "$TOKEN_FILE"
    mint_token
    echo "ok"
    ;;
  whoami)
    ensure_token
    TOKEN=$(cat "$TOKEN_FILE")
    curl -sS -X POST "$WP_GRAPHQL_ENDPOINT" \
      -H "Authorization: Bearer $TOKEN" \
      -H 'Content-Type: application/json' \
      -d '{"query":"{ viewer { id name email roles { nodes { name } } } }"}'
    echo
    ;;
  rest)
    METHOD="${1:?method required (GET/POST/PUT/DELETE)}"
    PATH_PART="${2:?path required, e.g. /wp-json/wp/v2/blog_post}"
    BODY="${3:-}"
    ensure_token
    TOKEN=$(cat "$TOKEN_FILE")
    URL="${WP_REST_ORIGIN%/}${PATH_PART}"
    if [ -n "$BODY" ]; then
      curl -sS -X "$METHOD" "$URL" \
        -H "Authorization: Bearer $TOKEN" \
        -H 'Content-Type: application/json' \
        -d "$BODY"
    else
      curl -sS -X "$METHOD" "$URL" \
        -H "Authorization: Bearer $TOKEN"
    fi
    echo
    ;;
  gql)
    BODY="${1:?graphql body required}"
    ensure_token
    TOKEN=$(cat "$TOKEN_FILE")
    curl -sS -X POST "$WP_GRAPHQL_ENDPOINT" \
      -H "Authorization: Bearer $TOKEN" \
      -H 'Content-Type: application/json' \
      -d "$BODY"
    echo
    ;;
  *)
    cat >&2 <<'USAGE'
usage:
  wp-author.sh login                     # mint a fresh JWT
  wp-author.sh whoami                    # print the authenticated user
  wp-author.sh rest GET   <path>
  wp-author.sh rest POST  <path> '<json>'
  wp-author.sh rest DELETE <path>
  wp-author.sh gql        '<graphql-body-json>'
USAGE
    exit 2
    ;;
esac
