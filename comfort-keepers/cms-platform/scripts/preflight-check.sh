#!/bin/sh
# Preflight check: hit each brand × page on a running server and fail if any
# fails A2P or SEO basics + advanced.
#
# Checks:
#   - HTTP 200
#   - required content markers (consent label on /contact, etc.)
#   - footer links to /privacy and /terms on every page
#   - Basic SEO:
#       * <html lang>, viewport meta, charset
#       * non-empty <title> (10–70 chars)
#       * meta description (50–170 chars)
#       * exactly one <h1>
#       * heading hierarchy (no h3 before any h2, no h4 before any h3)
#       * every <img> has an alt attribute
#       * public content is indexable; unpublished policy pages may be noindex
#   - Advanced SEO:
#       * <link rel="canonical"> present and matches host
#       * Open Graph: og:title, og:description, og:type, og:url, og:site_name
#       * Twitter card: twitter:card
#       * JSON-LD: at least one application/ld+json block with @context schema.org
#         and Organization or LocalBusiness type
#       * theme-color meta
#   - /robots.txt and /sitemap.xml return 200 and reference this host
#   - every internal href on the home page resolves with 200 (link walk)
#
# POSIX-sh compatible so it runs inside the curlimages/curl container used by
# the Cloud Build pre-deploy stage.
#
# Usage:
#   BASE_URL=http://127.0.0.1:3000 scripts/preflight-check.sh
#   BASE_URL=http://127.0.0.1:3000 BRANDS="brand1.com brand2.com" scripts/preflight-check.sh

set -eu

BASE_URL="${BASE_URL:-http://127.0.0.1:3000}"
BRANDS="${BRANDS:-trustedcomfortcare.com trustedhomecare.us trustedrespitecare.com}"
PAGES="/ /about /contact /privacy /terms"

# Map page → required content marker (regex). One per line: "<path>|<regex>".
REQUIRED_MARKERS='
/contact|consent to receive|Reply HELP|Privacy Policy
/privacy|Privacy Policy
/terms|Terms of Service|Terms and Conditions
'

TITLE_MIN=10
TITLE_MAX=70
DESC_MIN=50
DESC_MAX=170

failures=0
checked=0
BODY=/tmp/preflight-body.html

curl_with_host() {
  host="$1"
  path="$2"
  curl -s -o "$BODY" -w "%{http_code}" \
    -H "Host: $host" -H "X-Forwarded-Host: $host" \
    --max-time 30 "${BASE_URL}${path}" || echo "000"
}

marker_for_path() {
  path="$1"
  echo "$REQUIRED_MARKERS" | while IFS= read -r line; do
    case "$line" in
      "${path}|"*) echo "${line#*|}"; return 0 ;;
    esac
  done
}

fail() {
  echo "  FAIL  $1"
  failures=$((failures + 1))
}

# Extract content of <meta name="X"> or <meta property="X">.
meta_content() {
  attr="$1"
  name="$2"
  grep -oE "<meta [^>]*$attr=\"$name\"[^>]*content=\"[^\"]*\"" "$BODY" \
    | head -1 \
    | sed -E 's/.*content="([^"]*)".*/\1/'
}

# Extract <link rel="X" href="Y"> href.
link_href() {
  rel="$1"
  grep -oE "<link [^>]*rel=\"$rel\"[^>]*href=\"[^\"]*\"" "$BODY" \
    | head -1 \
    | sed -E 's/.*href="([^"]*)".*/\1/'
}

check_basic_seo() {
  host="$1"
  path="$2"

  # <html lang>
  if ! grep -qE '<html [^>]*lang="[a-zA-Z-]+"' "$BODY"; then
    fail "$host$path  missing <html lang>"
  fi
  # charset (Next emits `charSet="utf-8"` with capital S)
  if ! grep -qiE '<meta [^>]*charset="utf-8"' "$BODY"; then
    fail "$host$path  missing UTF-8 charset"
  fi
  # viewport
  if ! grep -qE '<meta [^>]*name="viewport"' "$BODY"; then
    fail "$host$path  missing viewport meta"
  fi

  # <title>
  title=$(grep -oE '<title>[^<]*</title>' "$BODY" | head -1 | sed -E 's/<title>(.*)<\/title>/\1/')
  if [ -z "$title" ]; then
    fail "$host$path  missing <title>"
  else
    tlen=$(printf "%s" "$title" | wc -c | tr -d ' ')
    if [ "$tlen" -lt "$TITLE_MIN" ] || [ "$tlen" -gt "$TITLE_MAX" ]; then
      fail "$host$path  title length $tlen (want ${TITLE_MIN}-${TITLE_MAX})"
    fi
  fi

  # meta description
  desc=$(meta_content "name" "description")
  if [ -z "$desc" ]; then
    fail "$host$path  missing meta description"
  else
    dlen=$(printf "%s" "$desc" | wc -c | tr -d ' ')
    if [ "$dlen" -lt "$DESC_MIN" ] || [ "$dlen" -gt "$DESC_MAX" ]; then
      fail "$host$path  description length $dlen (want ${DESC_MIN}-${DESC_MAX})"
    fi
  fi

  # Unpublished RespiteCare policies stay accessible but are intentionally noindex.
  robots=$(meta_content "name" "robots")
  if echo "$robots" | grep -qiE 'noindex|nofollow'; then
    case "$host:$path:$robots" in
      respitecare.ai:/privacy:noindex,follow|respitecare.ai:/terms:noindex,follow)
        if ! grep -qiE '<div[^>]*[[:space:]]data-policy-unpublished(=|[[:space:]]|>)' "$BODY"; then
          fail "$host$path  published policy has noindex"
        fi
        ;;
      *) fail "$host$path  robots meta has noindex/nofollow" ;;
    esac
  fi

  # exactly one <h1>
  h1count=$(grep -oE '<h1[ >]' "$BODY" | wc -l | tr -d ' ')
  if [ "$h1count" != "1" ]; then
    fail "$host$path  h1 count=$h1count (expected 1)"
  fi

  # Heading hierarchy: extract the order of h1/h2/h3/h4 tags
  hier=$(grep -oE '<h[1-4][ >]' "$BODY" | grep -oE 'h[1-4]')
  seen_h2=0
  seen_h3=0
  for h in $hier; do
    case "$h" in
      h2) seen_h2=1 ;;
      h3)
        if [ "$seen_h2" = "0" ]; then
          fail "$host$path  h3 appears before any h2"
          break
        fi
        seen_h3=1
        ;;
      h4)
        if [ "$seen_h3" = "0" ]; then
          fail "$host$path  h4 appears before any h3"
          break
        fi
        ;;
    esac
  done

  # Empty alt text is appropriate for deliberately decorative images.
  img_no_alt=$(grep -oE '<img [^>]*>' "$BODY" \
    | grep -vE '[[:space:]]alt="[^"]*"' | wc -l | tr -d ' ')
  if [ "$img_no_alt" -gt "0" ]; then
    fail "$host$path  $img_no_alt <img> tag(s) missing an alt attribute"
  fi
}

check_advanced_seo() {
  host="$1"
  path="$2"

  # canonical link — must exist, be absolute https URL, and (when running
  # against the real brand domain, not a dev.localhost) match the request host.
  canonical=$(link_href "canonical")
  if [ -z "$canonical" ]; then
    fail "$host$path  missing <link rel=canonical>"
  elif ! echo "$canonical" | grep -qE '^https?://[a-z0-9.-]+'; then
    fail "$host$path  canonical not absolute https URL: $canonical"
  else
    # In dev (host ends with .localhost) the canonical correctly points at the
    # production brand domain, so don't require a host match. In prod, do.
    case "$host" in
      *.localhost) ;;
      *)
        if ! echo "$canonical" | grep -qE "://$host"; then
          fail "$host$path  canonical host mismatch: $canonical"
        fi
        ;;
    esac
  fi

  # theme color
  if ! grep -qE '<meta [^>]*name="theme-color"' "$BODY"; then
    fail "$host$path  missing theme-color meta"
  fi

  # Open Graph
  for og in "og:title" "og:description" "og:type" "og:url" "og:site_name"; do
    if ! grep -qE "<meta [^>]*property=\"$og\"[^>]*content=\"[^\"]+\"" "$BODY"; then
      fail "$host$path  missing $og"
    fi
  done

  # Twitter card
  if ! grep -qE '<meta [^>]*name="twitter:card"' "$BODY"; then
    fail "$host$path  missing twitter:card"
  fi

  # JSON-LD with Organization or LocalBusiness
  jsonld=$(grep -oE '<script type="application/ld\+json"[^>]*>[^<]*</script>' "$BODY" | head -1)
  if [ -z "$jsonld" ]; then
    fail "$host$path  missing JSON-LD <script>"
  else
    if ! echo "$jsonld" | grep -q '"@context":"https://schema.org"'; then
      fail "$host$path  JSON-LD missing schema.org @context"
    fi
    if ! echo "$jsonld" | grep -qE '"@type":"(Organization|LocalBusiness)"'; then
      fail "$host$path  JSON-LD missing Organization or LocalBusiness type"
    fi
  fi
}

check_data_quality() {
  host="$1"
  path="$2"

  # Placeholder / invented-data scan. Any of these in the rendered HTML body
  # (visible text, not in scripts or comments only) fails the build.
  for needle in '<TODO' '&lt;TODO' 'lorem ipsum' 'Lorem ipsum' 'example\.com' 'placeholder_for' 'FIXME' 'XXX_REPLACE'; do
    if grep -qE "$needle" "$BODY"; then
      fail "$host$path  contains placeholder: $needle"
    fi
  done

  # MX lookup for every email shown on the page. An address that doesn't
  # resolve to an MX record is a fake/typo'd email and must not ship.
  # Use `|| true` so an empty match list doesn't trip `set -e`.
  emails=$( (grep -oE '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}' "$BODY" \
    | sort -u \
    | grep -viE '^(noreply|no-reply|donotreply|example|test|wpemoji)@') || true )

  # Skip MX checks if no DNS tool available (e.g. minimal curl container).
  # Cloud Build container can install bind-tools or use a fuller image to enable.
  if command -v dig >/dev/null 2>&1; then
    dns_tool="dig"
  elif command -v nslookup >/dev/null 2>&1; then
    dns_tool="nslookup"
  else
    dns_tool=""
  fi

  if [ -n "$dns_tool" ]; then
    for em in $emails; do
      domain="${em#*@}"
      mx_ok=0
      case "$dns_tool" in
        dig)
          mx=$(timeout 3 dig +short +tries=1 +time=2 MX "$domain" 2>/dev/null)
          [ -n "$mx" ] && mx_ok=1
          if [ "$mx_ok" = "0" ]; then
            a=$(timeout 3 dig +short +tries=1 +time=2 A "$domain" 2>/dev/null)
            [ -n "$a" ] && mx_ok=1
          fi
          ;;
        nslookup)
          timeout 3 nslookup -type=MX "$domain" 2>/dev/null | grep -qiE 'mail exchanger|MX preference' && mx_ok=1
          ;;
      esac
      if [ "$mx_ok" = "0" ]; then
        fail "$host$path  email '$em' has no MX/A record for $domain"
      fi
    done
  fi
}

check_contact_form_present() {
  host="$1"
  checked=$((checked + 1))
  code=$(curl_with_host "$host" "/contact")
  if [ "$code" != "200" ]; then
    fail "$host/contact  status=$code"
    return
  fi
  if grep -qiE '<div[^>]*[[:space:]]data-contact-form-missing(=|[[:space:]]|>)' "$BODY"; then
    fail "$host/contact  contact_form_embed is empty for this brand"
    return
  fi
  if grep -qiE '<form[ >]' "$BODY"; then
    return
  fi
  # FormEmbed renders a container on the server and mounts the widget in the browser.
  if grep -qiE '<div[^>]*[[:space:]]data-contact-form-embed(=|[[:space:]]|>)' "$BODY"; then
    return
  fi
  fail "$host/contact  no <form> or recognized embed widget"
}

check_respitecare_city_forms() {
  code=$(curl_with_host "respitecare.ai" "/")
  if [ "$code" != "200" ]; then
    fail "respitecare.ai/  city directory status=$code"
    return
  fi

  city_hosts=$(grep -oE 'href="https://[a-z0-9-]+\.respitecare\.ai/"' "$BODY" |
    sed -E 's@href="https://([^/]+)/"@\1@' |
    sort -u)
  for city_host in $city_hosts; do
    check_contact_form_present "$city_host"
  done
}

check_page() {
  host="$1"
  path="$2"
  checked=$((checked + 1))

  code=$(curl_with_host "$host" "$path")
  if [ "$code" != "200" ]; then
    fail "$host$path  status=$code"
    return
  fi

  marker=$(marker_for_path "$path")
  if [ -n "$marker" ]; then
    if ! grep -qE "$marker" "$BODY"; then
      fail "$host$path  missing marker: $marker"
      return
    fi
  fi

  if ! grep -qE 'href="/privacy"' "$BODY"; then
    fail "$host$path  missing footer link to /privacy"
    return
  fi
  if ! grep -qE 'href="/terms"' "$BODY"; then
    fail "$host$path  missing footer link to /terms"
    return
  fi

  check_basic_seo "$host" "$path"
  check_advanced_seo "$host" "$path"
  check_data_quality "$host" "$path"

  echo "  ok    $host$path"
}

check_robots_sitemap() {
  host="$1"
  checked=$((checked + 1))
  code=$(curl_with_host "$host" "/robots.txt")
  if [ "$code" != "200" ]; then
    fail "$host/robots.txt  status=$code"
  elif ! grep -qE '^User-Agent: \*' "$BODY"; then
    fail "$host/robots.txt  missing User-Agent: *"
  else
    # AEO/GEO: must explicitly allow major AI / answer-engine crawlers
    for bot in GPTBot ClaudeBot PerplexityBot Google-Extended Applebot-Extended; do
      if ! grep -qiE "^User-Agent: $bot" "$BODY"; then
        fail "$host/robots.txt  missing User-Agent allowlist for $bot"
      fi
    done
    echo "  ok    $host/robots.txt"
  fi

  checked=$((checked + 1))
  code=$(curl_with_host "$host" "/sitemap.xml")
  if [ "$code" != "200" ]; then
    fail "$host/sitemap.xml  status=$code"
  elif ! grep -qE '<urlset' "$BODY"; then
    fail "$host/sitemap.xml  missing <urlset>"
  elif ! grep -qE "<loc>[^<]*$host" "$BODY"; then
    fail "$host/sitemap.xml  no entry references $host"
  else
    echo "  ok    $host/sitemap.xml"
  fi
}

check_llms_txt() {
  host="$1"
  checked=$((checked + 1))
  code=$(curl_with_host "$host" "/llms.txt")
  if [ "$code" != "200" ]; then
    fail "$host/llms.txt  status=$code"
    return
  fi
  # Must be the llmstxt.org-style markdown: H1 title + at least one ## section
  if ! grep -qE '^# ' "$BODY"; then
    fail "$host/llms.txt  missing H1 title"
    return
  fi
  if ! grep -qE '^## ' "$BODY"; then
    fail "$host/llms.txt  missing any ## section"
    return
  fi
  # Sanity: must list at least the 5 core pages
  for slug in "/about" "/contact" "/privacy" "/terms"; do
    if ! grep -qE "$slug" "$BODY"; then
      fail "$host/llms.txt  missing reference to $slug"
      return
    fi
  done
  echo "  ok    $host/llms.txt"
}

check_internal_links() {
  host="$1"
  path="$2"
  code=$(curl_with_host "$host" "$path")
  [ "$code" = "200" ] || return 0

  links=$(grep -oE 'href="/[^"#?]*"' "$BODY" \
    | sed -E 's/href="([^"]*)"/\1/' \
    | grep -vE '^/_next/' \
    | sort -u)

  for link in $links; do
    checked=$((checked + 1))
    linkcode=$(curl_with_host "$host" "$link")
    if [ "$linkcode" != "200" ]; then
      fail "$host$path -> $link  status=$linkcode"
    fi
  done
}

echo "Preflight against $BASE_URL"
echo

for brand in $BRANDS; do
  echo "=== $brand ==="
  for page in $PAGES; do
    check_page "$brand" "$page"
  done
  check_contact_form_present "$brand"
  if [ "$brand" = "respitecare.ai" ]; then
    check_respitecare_city_forms
  fi
  check_robots_sitemap "$brand"
  check_llms_txt "$brand"
done

echo
echo "=== link walk ==="
for brand in $BRANDS; do
  check_internal_links "$brand" "/"
done

echo
echo "checks=$checked failures=$failures"
if [ "$failures" -gt 0 ]; then
  echo "PREFLIGHT FAILED"
  exit 1
fi
echo "PREFLIGHT PASSED"
