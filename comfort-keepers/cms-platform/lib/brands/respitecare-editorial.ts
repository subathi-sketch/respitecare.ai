import type { BlogPostFull, BlogPostSummary } from "@/lib/wp/blog-loader";

const MEDICARE_GUIDE_SLUG = "does-medicare-pay-for-respite-care";

const COVERAGE_OVERVIEW =
  "Learn when Medicare hospice covers inpatient respite and where to check Medicaid, VA, and other options for caregiver relief.";

const MEDICARE_GUIDE_BODY = `
<p>Respite care gives a family caregiver temporary relief. It can take place at home, at an adult day program, or in a facility. The setting matters when you ask a program to cover the cost. Read the <a href="https://www.nia.nih.gov/health/caregiving/what-respite-care">National Institute on Aging overview of respite care</a>.</p>

<h2>When Medicare covers respite care</h2>
<p>The Original Medicare hospice benefit covers a short inpatient respite stay of up to five days at a time when the hospice team arranges it in a Medicare-approved facility. You may owe 5% of the Medicare-approved amount for inpatient respite care. Ask the hospice team where the stay can take place and what you would owe. See <a href="https://www.medicare.gov/coverage/hospice-care">Medicare hospice coverage</a>.</p>
<p>Original Medicare generally does not pay for routine nonmedical long-term care, including help with everyday activities at home. If you have a Medicare Advantage plan, ask your plan whether it offers a separate respite or caregiver-support benefit and check the current Evidence of Coverage. See <a href="https://www.medicare.gov/coverage/long-term-care">Medicare long-term care coverage</a>.</p>

<h2>Where else to check for help paying</h2>
<ul>
  <li><strong>Medicaid.</strong> A state home- and community-based services waiver may include respite. Ask the state Medicaid agency which program covers the needed service, who qualifies, and how to apply. See <a href="https://www.medicaid.gov/medicaid/home-community-based-services/home-community-based-services-authorities/home-community-based-services-1915c">Medicaid’s home- and community-based services waiver overview</a>.</li>
  <li><strong>VA respite.</strong> The VA offers respite at home, through adult day health care, or through short nursing home stays. Eligibility depends on enrollment, clinical criteria, and local availability. Community care eligibility rules may apply, and there can be a copayment. Ask the Veteran’s VA social worker what is available. See <a href="https://www.va.gov/GERIATRICS/pages/Respite_Care.asp">VA respite care</a>.</li>
  <li><strong>Local caregiver programs.</strong> Contact your Area Agency on Aging through the <a href="https://eldercare.acl.gov/">Eldercare Locator</a> to ask about local respite programs, eligibility, and waitlists.</li>
  <li><strong>Long-term care insurance and private pay.</strong> Ask the insurer what the specific policy covers. If you plan to pay directly, ask for a written quote that includes the minimum visit, add-on fees, and cancellation terms.</li>
</ul>

<h2>What to ask before booking</h2>
<p>Write down the dates, type of care, and help needed. Ask the program whether it requires approval before booking, which providers it will pay, and what you would owe. For local service availability and contact options, <a href="/contact">contact RespiteCare.ai</a>.</p>
`.trim();

const SIBLINGS_GUIDE_SLUG = "talking-with-siblings-about-sharing-the-load";
const SIBLINGS_TITLE = "How to Talk With Siblings About Sharing Caregiving Responsibilities";
const SIBLINGS_DESCRIPTION =
  "Use a sample conversation and a shared plan to divide caregiving tasks, discuss costs, and schedule respite breaks.";

const SIBLINGS_GUIDE_BODY = `
<p>Start by naming the help you need and when you need it. Ask each sibling to take responsibility for a specific task or shift, then write down who will cover it and when you will check in again. Where possible, include the person receiving care in decisions about what support feels right to them.</p>

<h2>Start the conversation with one specific request</h2>
<p>Choose a time when everyone can talk without rushing. Describe what you are currently doing and name the gap you need help filling. You might say:</p>
<blockquote><p>“I’ve been covering weekday appointments and Saturdays. I need two Saturday mornings off this month. Can we decide who can cover those dates or help arrange respite care?”</p></blockquote>
<p>Give everyone time to say what they can realistically commit to. If no one can cover both dates, agree on who will look into outside help and when they will report back.</p>

<h2>Divide tasks by availability</h2>
<ul>
  <li><strong>In-person help:</strong> Cover a regular visit or provide a ride to an appointment.</li>
  <li><strong>Help from a distance:</strong> Make scheduling calls, compare respite programs, or maintain the shared calendar.</li>
  <li><strong>Backup coverage:</strong> Name someone to contact if a sibling has to cancel, and agree on how much notice to give.</li>
</ul>

<h2>Discuss respite care costs before booking</h2>
<p>Ask the program for a written estimate that includes the minimum visit length, any extra charges, and the cancellation policy. Agree on who will book the visit, who will pay the bill, and what each person can contribute. If the estimate is higher than the family can manage, use the <a href="/#find-help">Eldercare Locator information</a> to ask about local options.</p>

<h2>Put the plan in writing</h2>
<p>Record each task, the person responsible, the date, and the backup plan. For a first respite visit, use the <a href="/#planning-respite">respite care planning checklist</a> to prepare a handoff. Check in after the first visit and adjust the plan if it left a gap or asked too much of one person.</p>
`.trim();

export function withRespiteCareSummaryEdits(post: BlogPostSummary): BlogPostSummary {
  if (post.slug !== SIBLINGS_GUIDE_SLUG) return post;
  return {
    ...post,
    title: SIBLINGS_TITLE,
    dek: SIBLINGS_DESCRIPTION,
    readTimeMinutes: 2,
    heroImage: {
      sourceUrl: "/assets/respite-sibling-conversation.webp",
      altText: "People of different generations talking around a kitchen table",
    },
  };
}

export function withRespiteCareEditorialEdits(post: BlogPostFull): BlogPostFull {
  if (post.slug === SIBLINGS_GUIDE_SLUG) {
    return {
      ...post,
      ...withRespiteCareSummaryEdits(post),
      body: SIBLINGS_GUIDE_BODY,
      metaTitle: "How Siblings Can Share Caregiving Responsibilities",
      metaDescription: SIBLINGS_DESCRIPTION,
      author: null,
      reviewer: null,
      faqs: [],
    };
  }

  const reviewer = post.reviewer?.name.trim().toLowerCase() === "carol bradley bursack"
    ? null
    : post.reviewer;

  // Use sourced copy for the flagged CMS version. A revised WordPress article
  // takes over once it no longer includes these unverified promises.
  if (post.slug === MEDICARE_GUIDE_SLUG &&
      /free\s+30[-\s]minute call|up to 30 days of respite per year/i.test(post.body || "")) {
    return {
      ...post,
      author: null,
      reviewer: null,
      body: MEDICARE_GUIDE_BODY,
      dek: COVERAGE_OVERVIEW,
      metaDescription: COVERAGE_OVERVIEW,
      faqs: [],
    };
  }

  return reviewer === post.reviewer ? post : { ...post, reviewer };
}
