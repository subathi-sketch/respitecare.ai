<?php
/**
 * Plugin Name: CMS Platform — llms.txt Generator
 * Description: Exposes a per-brand llms.txt at /wp-json/cms-platform/v1/llms-txt?domain=<brand>. Next.js /llms.txt proxies here. Auto-includes every published Blog Post scoped to the brand.
 * Version: 1.0.0
 * Author: CMS Platform
 *
 * Install: upload to wp-content/plugins/cms-llms-txt/cms-llms-txt.php and activate.
 *
 * Contract:
 *   GET /wp-json/cms-platform/v1/llms-txt?domain=<brand.domain>&site_url=<https://host>
 *     200 text/plain — the llms.txt body
 *     404            — unknown brand
 */

if (!defined('ABSPATH')) exit;

add_action('rest_api_init', function () {
    register_rest_route('cms-platform/v1', '/llms-txt', [
        'methods'  => 'GET',
        'callback' => 'cms_platform_render_llms_txt',
        'permission_callback' => '__return_true',
        'args' => [
            'domain'   => ['type' => 'string', 'required' => true],
            'site_url' => ['type' => 'string', 'required' => false],
        ],
    ]);
});

function cms_platform_render_llms_txt(WP_REST_Request $req) {
    $domain   = sanitize_text_field($req->get_param('domain'));
    $site_url = esc_url_raw($req->get_param('site_url') ?: ('https://' . $domain));

    // Find the brand record matching the domain ACF field.
    $brand = cms_platform_find_brand_by_domain($domain);
    if (!$brand) {
        return new WP_REST_Response('Unknown brand', 404, ['Content-Type' => 'text/plain']);
    }

    $display_name = get_field('display_name', $brand->ID) ?: $brand->post_title;
    $tagline      = get_field('tagline', $brand->ID) ?: '';

    $body  = "# {$display_name}\n\n";
    if ($tagline) {
        $body .= "> {$tagline}\n\n";
    }

    // Core static pages (must match the Next.js routes).
    $body .= "## Pages\n";
    $body .= "- [Home]({$site_url}/): Overview of services and how we help families\n";
    $body .= "- [About]({$site_url}/about): Who we are and how we work\n";
    $body .= "- [Contact]({$site_url}/contact): Get in touch, request an assessment\n";
    $body .= "- [Privacy Policy]({$site_url}/privacy): How we handle your information, including SMS data\n";
    $body .= "- [Terms of Service]({$site_url}/terms): Terms governing use of our services and SMS program\n\n";

    // Per-brand published Blog Posts. Group by kind taxonomy ("story" / "guide").
    $posts = cms_platform_brand_posts($brand->ID);
    if (!empty($posts)) {
        $by_kind = [];
        foreach ($posts as $p) {
            $kinds = wp_get_post_terms($p->ID, 'post_kind', ['fields' => 'slugs']);
            $kind  = !empty($kinds) ? $kinds[0] : 'post';
            $by_kind[$kind][] = $p;
        }
        foreach ($by_kind as $kind => $items) {
            $heading = ucfirst($kind) . 's';
            $body .= "## {$heading}\n";
            // Alias map: maps the post_kind slug to the URL alias used by the Next.js
            // brand template. Falls back to the kind slug.
            $alias_map = cms_platform_kind_alias_map($domain);
            $alias = $alias_map[$kind] ?? $kind;
            foreach ($items as $p) {
                $dek = get_field('dek', $p->ID) ?: '';
                $line = "- [{$p->post_title}]({$site_url}/{$alias}/{$p->post_name})";
                if ($dek) $line .= ": " . wp_strip_all_tags($dek);
                $body .= $line . "\n";
            }
            $body .= "\n";
        }
    }

    return new WP_REST_Response($body, 200, ['Content-Type' => 'text/plain; charset=utf-8']);
}

function cms_platform_find_brand_by_domain($domain) {
    $q = new WP_Query([
        'post_type'      => 'brand',
        'post_status'    => 'publish',
        'posts_per_page' => 1,
        'no_found_rows'  => true,
        'meta_query'     => [[ 'key' => 'domain', 'value' => $domain, 'compare' => '=' ]],
    ]);
    return $q->have_posts() ? $q->posts[0] : null;
}

function cms_platform_brand_posts($brand_id) {
    // Posts where the ACF post_object `brand` field points at this brand.
    $q = new WP_Query([
        'post_type'      => 'blog_post',
        'post_status'    => 'publish',
        'posts_per_page' => 500,
        'no_found_rows'  => true,
        'orderby'        => 'date',
        'order'          => 'DESC',
        'meta_query'     => [[ 'key' => 'brand', 'value' => (string) $brand_id, 'compare' => '=' ]],
    ]);
    return $q->posts;
}

/**
 * Per-brand kind alias map. Mirrors BRAND_TEMPLATES.kindRoutes in the Next.js
 * registry. Update here when a new brand defines its own alias scheme.
 */
function cms_platform_kind_alias_map($domain) {
    $map = [
        'respitecare.ai'        => ['story' => 'caregivers', 'guide' => 'handbooks'],
        'localhost'             => ['story' => 'stories',    'guide' => 'guides'],
    ];
    return $map[$domain] ?? ['story' => 'stories', 'guide' => 'guides'];
}
