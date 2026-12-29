# Authoring credentials — setup

The cms-platform reads WordPress via GraphQL (no auth) but writes (creating posts, tagging terms, uploading media) require authentication. Auth is JWT-based.

---

## TL;DR

```bash
# One-time setup
cp comfort-keepers/cms-platform/.env.example comfort-keepers/cms-platform/.env.local
# Fill in WP_API_PASS with the cms-api user's password

# Verify
cd comfort-keepers/cms-platform
scripts/wp-author.sh whoami
# → {"data":{"viewer":{"name":"CMS API","email":"cms-api@wigoh.ai",...}}}
```

That's it. After that, `scripts/wp-author.sh` handles JWT minting, caching, and refreshing automatically.

---

## How auth is set up

| Piece | What | Where |
|---|---|---|
| **WPGraphQL JWT Authentication** plugin | Adds `login` and `refreshJwtAuthToken` mutations to WPGraphQL. Validates JWTs on every authenticated request. | Installed on `blog.aimarketingtechnology.com` |
| **`GRAPHQL_JWT_AUTH_SECRET_KEY`** constant | 64-char hex secret used to sign + verify JWTs | Defined in `wp/wp-config.php` on the WP server |
| **`cms-api` WP user** | Editor-role WordPress user dedicated to API access. Can create/edit/publish/delete blog posts; cannot install plugins, manage users, or change site settings. | WP admin → Users → cms-api (id 11) |
| **`WP_API_PASS`** in `.env.local` | The cms-api user's password. Used once per session to mint a JWT via the `login` mutation. | Local dev: `.env.local` (gitignored). Production: Google Secret Manager. |
| **`.wp-author-token`** | The cached short-lived JWT (5-min expiry). Re-minted automatically by `wp-author.sh` when it expires. | Local dev: gitignored next to the cms-platform package. Production: kept only in memory. |

Why JWT (not WP Application Passwords): the WP install strips the plaintext value from Application Password create responses (a hosting-level filter we couldn't track down), so they're effectively unusable here. JWT works around that by going through GraphQL, which the filter doesn't touch.

---

## Local setup

```bash
cp comfort-keepers/cms-platform/.env.example comfort-keepers/cms-platform/.env.local
```

Edit `.env.local`:

```
WP_GRAPHQL_ENDPOINT=https://www.blog.aimarketingtechnology.com/graphql
WP_REST_ORIGIN=https://www.blog.aimarketingtechnology.com
WP_API_USER=cms-api
WP_API_PASS=<the cms-api password — ask the team lead or your secret store>
```

`.env.local` and `.wp-author-token` are both gitignored.

---

## The `scripts/wp-author.sh` helper

```bash
# Print who you're authenticated as
scripts/wp-author.sh whoami

# WP REST API (uses the same JWT in the Authorization header)
scripts/wp-author.sh rest GET '/wp-json/wp/v2/blog_topic?per_page=50&_fields=id,name,slug,count'
scripts/wp-author.sh rest POST '/wp-json/wp/v2/blog_topic' '{"name":"Companion Care"}'
scripts/wp-author.sh rest POST '/wp-json/wp/v2/blog_post/916' '{"blog_topic":[150,151]}'

# WPGraphQL queries/mutations
scripts/wp-author.sh gql '{"query":"{ viewer { name } }"}'

# Force-refresh the cached token (e.g. after changing password)
scripts/wp-author.sh login
```

The helper:
1. Loads `.env.local`
2. Checks `.wp-author-token` — if missing or expired (<30s left), calls the `login` mutation to mint a new one
3. Sends the request with `Authorization: Bearer <jwt>`

---

## Production credential storage (Cloud Build / Cloud Run)

```bash
# Store the cms-api password
echo -n "<password>" | gcloud secrets create cms-platform-wp-api-pass \
  --project=wigoh-481303 --data-file=-

# Grant Cloud Run service account read access
gcloud secrets add-iam-policy-binding cms-platform-wp-api-pass \
  --project=wigoh-481303 \
  --member=serviceAccount:cloudrun-runtime@wigoh-481303.iam.gserviceaccount.com \
  --role=roles/secretmanager.secretAccessor
```

In `cloudbuild.yaml`'s deploy step, add:

```yaml
- '--set-secrets=WP_API_PASS=cms-platform-wp-api-pass:latest'
```

To rotate:
```bash
echo -n "<new-password>" | gcloud secrets versions add cms-platform-wp-api-pass --data-file=-
# Then change the cms-api password in WP admin to match, and redeploy Cloud Run.
```

---

## Things to keep in mind

- **Token TTL.** The authToken expires in 5 minutes. `wp-author.sh` re-mints on demand so you don't need to think about it. For long-running scripts, the helper handles it transparently between calls.
- **Editor scope.** The cms-api user can do anything an Editor can: create/edit/publish/delete any post, manage categories/tags. It **cannot** install plugins, manage users, change site settings, or edit the theme. That's intentional — compromise = blog content damage at worst.
- **Never commit `.env.local` or `.wp-author-token`.** Both are in `.gitignore`. If you accidentally commit either, rotate the cms-api password immediately and force-push to remove from history.
- **JWT secret rotation.** The `GRAPHQL_JWT_AUTH_SECRET_KEY` in `wp-config.php` invalidates all existing tokens when changed. Rotate it on the WP side if you suspect a JWT was leaked.
- **Don't widen the role.** Resist the temptation to give cms-api Administrator. Any task that needs Administrator should be done by a human in WP admin, not the API.
