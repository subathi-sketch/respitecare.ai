import Link from "next/link";
import type { ReactNode } from "react";
import { Surface, Container, Stack, Heading, Text } from "@/components/primitives";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import { RESPITE_CARE_DOMAIN } from "@/lib/brands/respitecare";

/**
 * Sanitize WYSIWYG legal body HTML so it composes cleanly under the
 * page-template's h1.
 *
 *   - Strip the document-level <h1> at the top (the template renders one).
 *   - Promote <h3> to <h2> so heading hierarchy stays valid (the source
 *     CK content skips h2 entirely).
 */
function highlightCompanyNames(html: string): string {
  if (!html) return "";
  // Match capitalized word sequences ending with INC, LLC, Corp, Corporation, Co, etc. (optionally with dots/quotes and optional comma before suffix)
  const companyRegex = /\b([A-Z0-9][A-Za-z0-9&'’]*(?:\s+[A-Z0-9][A-Za-z0-9&'’]*)*,?\s+(?:INC|Inc|LLC|Llc|Corp|Corporation|Co)\b\.?)/g;
  return html.replace(companyRegex, '<span class="company-highlight">$1</span>');
}

function linkifyEmails(html: string): string {
  if (!html) return "";
  // Match HTML tags or email addresses
  const tagOrEmailRegex = /(<\/?[a-zA-Z0-9]+[^>]*>)|([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  let inAnchor = false;
  return html.replace(tagOrEmailRegex, (match, tag, email) => {
    if (tag) {
      const lowerTag = tag.toLowerCase();
      if (lowerTag.startsWith("<a ") || lowerTag.startsWith("<a>")) {
        inAnchor = true;
      } else if (lowerTag.startsWith("</a>")) {
        inAnchor = false;
      }
      return tag;
    }
    if (email) {
      if (inAnchor) {
        return email;
      }
      return `<a href="mailto:${email}">${email}</a>`;
    }
    return match;
  });
}

function normalizeLegalHtml(markdown: string): string {
  if (!markdown) return "";

  // If it's already HTML (contains standard tags), strip top-level h1 and normalize headers
  if (/<(p|div|h[1-6]|ul|ol|li)\b/i.test(markdown)) {
    const html = markdown
      .replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi, "")
      .replace(/<h3(\s[^>]*)?>/gi, "<h2$1>")
      .replace(/<\/h3>/gi, "</h2>")
      // Promote markdown headings wrapped in paragraph tags (e.g. <p>## 1. Use of Our Content</p>)
      .replace(/<p>\s*(?:<strong>)?\s*##\s+(.*?)\s*(?:<\/strong>)?\s*<\/p>/gi, "<h2>$1</h2>")
      .replace(/<p>\s*(?:<strong>)?\s*###\s+(.*?)\s*(?:<\/strong>)?\s*<\/p>/gi, "<h3>$1</h3>")
      // Promote paragraphs starting with a section number (e.g. <p>1. Use of Our Content</p>) to <h2> headings
      .replace(/<p>\s*(?:<strong>)?\s*(\d+(?:\.\d+)*\.\s+[^<]{1,100}?)\s*(?:<\/strong>)?\s*(?:<br\s*\/?>)?\s*<\/p>/gi, "<h2>$1</h2>");
    return highlightCompanyNames(linkifyEmails(html));
  }

  // Otherwise, compile Markdown/Plaintext dynamically to rich semantic HTML
  const lines = markdown.split(/\r?\n/);
  const result: string[] = [];
  let inList: "ul" | "ol" | null = null;

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].trim();

    // Handle list closing on empty lines
    if (!line) {
      if (inList) {
        result.push(`</${inList}>`);
        inList = null;
      }
      continue;
    }

    // 1. Headers: ## Header or ### Header
    const headerMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headerMatch) {
      if (inList) {
        result.push(`</${inList}>`);
        inList = null;
      }
      const level = headerMatch[1].length;
      // Map # -> h1, ## -> h2, ### -> h3
      const tag = level === 1 ? "h1" : level === 2 ? "h2" : "h3";

      let titleText = headerMatch[2]
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em>$1</em>");

      result.push(`<${tag}>${titleText}</${tag}>`);
      continue;
    }

    // 2. Unordered lists: starts with "- " or "* "
    const ulMatch = line.match(/^[-*]\s+(.+)$/);
    if (ulMatch) {
      if (inList !== "ul") {
        if (inList) result.push(`</${inList}>`);
        result.push("<ul>");
        inList = "ul";
      }
      let content = ulMatch[1]
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em>$1</em>");
      result.push(`<li>${content}</li>`);
      continue;
    }

    // 3. Ordered lists / Section Headings: starts with "1. " or "1.1. " or "2. " etc.
    const olMatch = line.match(/^(\d+(?:\.\d+)*)\.\s+(.+)$/);
    if (olMatch) {
      if (inList) {
        result.push(`</${inList}>`);
        inList = null;
      }
      let sectionNumber = olMatch[1];
      let content = olMatch[2]
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em>$1</em>");
      
      // If it's a short line starting with a capital letter, it's a section heading, not a list item!
      const plainText = content.replace(/<[^>]*>/g, "");
      if (plainText.length < 100 && /^[A-Z]/.test(plainText)) {
        result.push(`<h2>${sectionNumber}. ${content}</h2>`);
      } else {
        if (inList !== "ol") {
          result.push("<ol>");
          inList = "ol";
        }
        result.push(`<li>${content}</li>`);
      }
      continue;
    }

    // 4. Paragraph text
    if (inList) {
      result.push(`</${inList}>`);
      inList = null;
    }

    let parsedLine = line
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>");

    result.push(`<p>${parsedLine}</p>`);
  }

  if (inList) {
    result.push(`</${inList}>`);
  }

  return highlightCompanyNames(linkifyEmails(result.join("\n")));
}

export function LegalPage({
  title,
  body,
  updatedAt,
  fallbackNotice,
  plain = false,
}: {
  title: string;
  body: string | null;
  updatedAt: string | null;
  fallbackNotice: ReactNode;
  /** Single left-aligned reading column with no banner. */
  plain?: boolean;
}) {
  const dateLabel = updatedAt
    ? new Date(updatedAt).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    : null;
  const normalized = body?.trim() ? normalizeLegalHtml(body) : null;

  if (plain) {
    return (
      <main className="w-full bg-background py-12 md:py-16" data-policy-unpublished={normalized ? undefined : true}>
        <Container size="lg" padX="lg">
          <div className="mx-auto max-w-[46rem] text-text [overflow-wrap:anywhere]">
            <h1 className="font-display text-3xl font-extrabold leading-tight md:text-4xl">{title}</h1>
            {normalized && dateLabel && <p className="mt-3 text-text-muted">Effective date: {dateLabel}</p>}
            {normalized ? (
              <article className="legal-prose mt-8 leading-relaxed" dangerouslySetInnerHTML={{ __html: normalized }} />
            ) : (
              <div className="mt-8">{fallbackNotice}</div>
            )}
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main className="w-full bg-background">
      {/* Premium Full-Width Banner with Brand Primary Color */}
      <div className="w-full bg-primary py-14 md:py-20 text-center border-b border-border shadow-sm">
        <Container size="lg" padX="lg">
          <h1 className="text-3xl md:text-5xl font-extrabold text-primary-fg font-display tracking-tight leading-tight">
            {title}
          </h1>
        </Container>
      </div>

      <div className="py-12 md:py-20" data-policy-unpublished={normalized ? undefined : true}>
        <Container size="lg" padX="lg">
          {normalized && dateLabel && (
            <p
              className="text-center italic text-text-muted mb-12 font-medium"
              style={{ fontSize: "20px", lineHeight: "32px" }}
            >
              This policy is effective and was last updated: {dateLabel}.
            </p>
          )}

          {normalized ? (
            <article
              className="legal-prose max-w-none text-text leading-relaxed"
              dangerouslySetInnerHTML={{ __html: normalized }}
            />
          ) : (
            <div className="py-4 text-text">
              {fallbackNotice}
            </div>
          )}
        </Container>
      </div>
    </main>
  );
}

/** Basic Respite Care text, shown until WordPress has its own policy text. */
function RespiteCarePolicy({ kind }: { kind: "privacy" | "terms" }) {
  const email = <a href="mailto:hello@respitecare.ai">hello@respitecare.ai</a>;
  return (
    <article className="legal-prose">
      <p>Effective date: December 31, 2026</p>
      {kind === "privacy" ? (
        <>
          <p>This policy explains what information is handled when you use respitecare.ai.</p>
          <h2>Information we collect</h2>
          <p>You can read the site without an account, and it has no enquiry form. Our hosting provider and content system automatically receive technical information, such as your IP address, browser type, the page requested and the time.</p>
          <p>If you email us, we receive your email address and whatever you write. Please do not send medical records or insurance numbers.</p>
          <h2>How we use it</h2>
          <p>We use technical information to run the site, keep it secure and fix faults. We use emails to answer you. We do not sell personal information or use it for advertising.</p>
          <h2>Who receives it</h2>
          <p>Service providers that host the site, deliver its content and handle our email process information for us. We may disclose information when the law requires it.</p>
          <h2>Cookies and other websites</h2>
          <p>The site does not use advertising or analytics cookies. It links to other organizations and lets you share guides on X or LinkedIn. Their privacy policies apply once you leave.</p>
          <h2>Keeping and deleting information</h2>
          <p>We keep information only as long as needed for these purposes and to meet legal duties. To ask what we hold about you, or to correct or delete it, email {email}.</p>
          <h2>Children</h2>
          <p>The site is meant for adults and does not knowingly collect information from children under 13.</p>
          <h2>Changes and contact</h2>
          <p>We will post any change here with a new effective date. Questions: {email}.</p>
        </>
      ) : (
        <>
          <p>These terms apply to respitecare.ai. By using the site you agree to them.</p>
          <h2>What the site provides</h2>
          <p>General information about respite care for family caregivers. The site does not provide care, arrange bookings or check eligibility for any program.</p>
          <h2>Not professional advice</h2>
          <p>The guides are not medical, legal, financial or benefits advice. Talk to a qualified professional about your situation. If anyone is in immediate danger, call 911 in the U.S. For mental health crisis support, call or text 988.</p>
          <h2>Programs and benefits</h2>
          <p>Coverage, eligibility, prices and availability change. Confirm them with the program, insurer or agency before relying on them.</p>
          <h2>Other websites</h2>
          <p>We link to outside organizations for your convenience. We do not control their content or services.</p>
          <h2>Using our content</h2>
          <p>You may read, print and share links to the guides for personal use. Do not republish them commercially without written permission, or interfere with how the site works.</p>
          <h2>Limits of responsibility</h2>
          <p>The site is provided as it is, without a promise that it is complete, current or always available. To the extent the law allows, respitecare.ai is not liable for loss that results from relying on it.</p>
          <h2>Changes and contact</h2>
          <p>We will post any change here with a new effective date. Questions: {email}.</p>
        </>
      )}
    </article>
  );
}

export function PrivacyTemplate({ brand, location }: BrandTemplateProps) {
  return (
    <LegalPage
      title="Privacy Policy"
      body={location?.privacyPolicyBodyHtml?.trim() || brand.legal.privacyBody}
      updatedAt={location?.privacyUpdatedAt || brand.legal.privacyUpdatedAt}
      plain={brand.domain === RESPITE_CARE_DOMAIN}
      fallbackNotice={brand.domain === RESPITE_CARE_DOMAIN
        ? <RespiteCarePolicy kind="privacy" />
        : "Privacy policy is being prepared. Please check back shortly."}
    />
  );
}

export function TermsTemplate({ brand, location }: BrandTemplateProps) {
  return (
    <LegalPage
      title="Terms of Service"
      body={location?.termsBody?.trim() || brand.legal.termsBody}
      updatedAt={location?.termsLastUpdated || brand.legal.termsUpdatedAt}
      plain={brand.domain === RESPITE_CARE_DOMAIN}
      fallbackNotice={brand.domain === RESPITE_CARE_DOMAIN
        ? <RespiteCarePolicy kind="terms" />
        : "Terms of service are being prepared. Please check back shortly."}
    />
  );
}
