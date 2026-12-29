#!/usr/bin/env python3
"""One-time backfill: tag every existing blog_post with the matching blog_brand
taxonomy term based on its ACF `brand` post-object value.

Idempotent — skips posts that already have a blog_brand term. Re-runnable.
Uses REST throughout (more reliable pagination than GraphQL on this WP install).
"""
import base64
import json
import os
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

# Load .env.local
for line in (ROOT / ".env.local").read_text().splitlines():
    if "=" in line and not line.startswith("#"):
        k, v = line.split("=", 1)
        os.environ.setdefault(k.strip(), v.strip())
REST = os.environ["WP_REST_ORIGIN"]

# Brand CPT databaseId -> blog_brand term_id.
BRAND_TO_TERM = {
    803: 159,  # respitecare-ai
    948: 160,  # veteranshomecare
    956: 161,  # trustedseniorcarenearme-com
    951: 162,  # trustedmemorycare-com
    955: 163,  # seniorcompanioncarenearme-com
    954: 164,  # eldercareservicesnearme-com
    947: 165,  # comfortcare
    953: 166,  # 24homecarenearme-com
    804: 167,  # localhost-dev
}


def _token_exp(tok: str) -> int:
    seg = tok.split(".")[1]
    seg += "=" * (-len(seg) % 4)
    return int(json.loads(base64.urlsafe_b64decode(seg)).get("exp", 0))


_token_cache: dict = {"value": None}


def jwt() -> str:
    """Mint or reuse a JWT. Refreshes when <60s remain on the cached token."""
    cached = _token_cache["value"]
    if cached and _token_exp(cached) - int(time.time()) > 60:
        return cached
    subprocess.run(["scripts/wp-author.sh", "login"], capture_output=True, check=True)
    tok = (ROOT / ".wp-author-token").read_text().strip()
    _token_cache["value"] = tok
    return tok


def fetch(url: str, token: str):
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {token}"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read(), resp.headers


def post(url: str, body: dict, token: str) -> dict:
    req = urllib.request.Request(
        url,
        data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json", "Authorization": f"Bearer {token}"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read())


def main() -> int:
    total_pages_url = f"{REST}/wp-json/wp/v2/blog_post?per_page=100&page=1&_fields=id"
    _, headers = fetch(total_pages_url, jwt())
    total = int(headers.get("X-WP-Total", 0))
    total_pages = int(headers.get("X-WP-TotalPages", 1))
    print(f"Walking {total} posts across {total_pages} pages")

    tagged = skipped_already = skipped_no_brand = errors = 0
    for page in range(1, total_pages + 1):
        url = f"{REST}/wp-json/wp/v2/blog_post?per_page=100&page={page}&_fields=id,blog_brand,acf"
        body, _ = fetch(url, jwt())
        posts = json.loads(body)
        for p in posts:
            pid = p["id"]
            if p.get("blog_brand"):
                skipped_already += 1
                continue
            brand_id = (p.get("acf") or {}).get("brand")
            if not brand_id:
                skipped_no_brand += 1
                continue
            try:
                brand_id = int(brand_id) if not isinstance(brand_id, dict) else int(brand_id.get("ID", 0))
            except Exception:
                skipped_no_brand += 1
                continue
            term = BRAND_TO_TERM.get(brand_id)
            if not term:
                skipped_no_brand += 1
                print(f"  unmapped brand {brand_id} on post {pid}", file=sys.stderr)
                continue
            try:
                post(
                    f"{REST}/wp-json/wp/v2/blog_post/{pid}",
                    {"blog_brand": [term]},
                    jwt(),
                )
                tagged += 1
                if tagged % 50 == 0:
                    print(f"  ...{tagged} tagged (page {page}/{total_pages})", file=sys.stderr)
                    sys.stderr.flush()
            except Exception as e:
                errors += 1
                print(f"  err post {pid}: {e}", file=sys.stderr)
        print(f"page {page}/{total_pages} done", file=sys.stderr)
        sys.stderr.flush()

    print(f"\nDone. tagged={tagged} already={skipped_already} no_brand={skipped_no_brand} errors={errors}")
    return 0 if errors == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
