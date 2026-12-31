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

function RespiteCarePolicyNotice() {
  return <p>The site owner has not yet published the approved notice.</p>;
}

function RespiteCarePolicyDraft({ kind }: { kind: "privacy" | "terms" }) {
  return (
    <article className="legal-prose mx-auto max-w-[46rem] text-text">
      <p><strong>Draft for review.</strong> The site owner is reviewing this text before publication.</p>
      {kind === "privacy" ? (
        <>
          <h2>What information you share</h2>
          <p>When you email us or submit an enquiry through a form, you may provide your name, email address, phone number, ZIP code, and the details you choose to include. Please avoid sending medical records, insurance numbers, or other sensitive information through a general enquiry.</p>
          <h2>How enquiries are handled</h2>
          <p>We use your contact details and message to respond to your enquiry. If you contact a local office directly, that office handles your message and can explain its own privacy practices.</p>
          <h2>Website hosting and embedded forms</h2>
          <p>Website hosting and form providers may receive technical information when you use their services. An embedded form may send your information to the provider that runs it. Review any privacy notice shown with the form before you submit it.</p>
          <h2>Privacy questions</h2>
          <p>To ask about information you shared, request a correction, or ask about deletion, email <a href="mailto:hello@respitecare.ai">hello@respitecare.ai</a>. If you sent the information to a local office directly, contact that office.</p>
        </>
      ) : (
        <>
          <h2>Using RespiteCare.ai</h2>
          <p>RespiteCare.ai provides general information for families exploring respite care, along with contact options for local offices. The guides can help you prepare questions for an office, care team, or benefits program.</p>
          <h2>Enquiries and booking</h2>
          <p>An enquiry is a request for information. Confirm coverage area, availability, prices, minimum visits, and service terms directly with the office before relying on any arrangement. Any booking and payment terms come from the provider you engage.</p>
          <h2>Care and benefits information</h2>
          <p>Talk with a qualified professional about care decisions, and confirm eligibility and coverage with the relevant program or insurer. If someone is in immediate danger, call your local emergency number.</p>
          <h2>Other websites</h2>
          <p>We link to local offices and outside resources. The organization running each linked site is responsible for its services, content, and terms.</p>
          <h2>Questions about the site</h2>
          <p>Use our <Link href="/contact">contact page</Link> to ask about the site or report an error. See the <Link href="/privacy">Privacy Policy</Link> for information about enquiries and privacy.</p>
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
        ? !location && process.env.NODE_ENV === "development"
          ? <RespiteCarePolicyDraft kind="privacy" />
          : <RespiteCarePolicyNotice />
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
        ? !location && process.env.NODE_ENV === "development"
          ? <RespiteCarePolicyDraft kind="terms" />
          : <RespiteCarePolicyNotice />
        : "Terms of service are being prepared. Please check back shortly."}
    />
  );
}
