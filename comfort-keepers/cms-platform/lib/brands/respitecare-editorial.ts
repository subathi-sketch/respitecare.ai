import type { BlogPostFull, BlogPostSummary } from "@/lib/wp/blog-loader";

const MEDICARE_GUIDE_SLUG = "does-medicare-pay-for-respite-care";

const COVERAGE_OVERVIEW =
  "Questions to ask your hospice team about inpatient respite, eligibility, and what your plan covers.";

const MEDICARE_GUIDE_BODY = `
<p>For someone receiving Medicare hospice care, a short inpatient respite stay may be covered when the hospice team arranges it. Ask the team which arrangements apply to your situation. <a href="/#what-is-respite-care">Read about respite care</a>.</p>

<h2>When Medicare covers respite care</h2>
<p>The Original Medicare hospice benefit covers a short inpatient respite stay of up to five days at a time when the hospice team arranges it in a Medicare-approved facility. You may owe 5% of the Medicare-approved amount for inpatient respite care. Ask the hospice team where the stay can take place and what you would owe. See <a href="https://www.medicare.gov/coverage/hospice-care">Medicare hospice coverage</a>.</p>
<p>Original Medicare generally does not pay for routine nonmedical long-term care, including help with everyday activities at home. If you have a Medicare Advantage plan, ask your plan whether it offers a separate respite or caregiver-support benefit and check the current Evidence of Coverage. See <a href="https://www.medicare.gov/coverage/long-term-care">Medicare long-term care coverage</a>.</p>

<h2>Other public programs</h2>
<ul>
  <li><strong>Medicaid.</strong> A state home- and community-based services waiver may include respite. Ask the state Medicaid agency which program covers the needed service, who qualifies, and how to apply. See <a href="https://www.medicaid.gov/medicaid/home-community-based-services/home-community-based-services-authorities/home-community-based-services-1915c">Medicaid’s home- and community-based services waiver overview</a>.</li>
  <li><strong>VA respite.</strong> The VA offers respite at home, through adult day health care, or through short nursing home stays. Eligibility depends on enrollment, clinical criteria, and local availability. Community care eligibility rules may apply, and there can be a copayment. Ask the Veteran’s VA social worker what is available. See <a href="https://www.va.gov/GERIATRICS/pages/Respite_Care.asp">VA respite care</a>.</li>
  <li><strong>Local caregiver programs.</strong> Contact your Area Agency on Aging through the <a href="https://eldercare.acl.gov/">Eldercare Locator</a> to ask about local respite programs, eligibility, and waitlists.</li>
</ul>

<h2>Find a local office</h2>
<p>For information about a particular program, ask the agency that runs it who qualifies and whether there is a wait. The <a href="https://eldercare.acl.gov/home">Eldercare Locator</a> can help you find a local office.</p>
`.trim();

const SIBLINGS_GUIDE_SLUG = "talking-with-siblings-about-sharing-the-load";
const SIBLINGS_TITLE = "How can siblings share caregiving?";
const SIBLINGS_DESCRIPTION =
  "Use a sample conversation and a shared plan to divide caregiving tasks, arrange backup help, and schedule respite breaks.";

const SIBLINGS_GUIDE_BODY = `
<p>Start with one date you need covered. Ask what each person can take on and check that the plan works for the person receiving care.</p>

<h2>Ask for a specific date</h2>
<p>Choose a time when everyone can talk without rushing. You might say:</p>
<blockquote><p>“I’ve been covering weekday appointments and Saturdays. I need two Saturday mornings off this month. Can we decide who can cover those dates or help arrange respite care?”</p></blockquote>
<p>A sample reply from a sibling who lives elsewhere:</p>
<blockquote><p>“I can take Saturday morning. Could you call on Friday to check the plan with Mom and let everyone know if anything changes?”</p></blockquote>

<h2>Share the work</h2>
<ul>
  <li><strong>In-person help:</strong> Cover a regular visit or provide a ride to an appointment.</li>
  <li><strong>Help from a distance:</strong> Make scheduling calls, compare respite programs, or maintain the shared calendar.</li>
</ul>

<h2>Write down the plan and a backup</h2>
<p>If someone cannot cover a shift, who will call for help? Write down the backup person and how to reach them.</p>
<p><strong>Saturday morning</strong><br>Who’s visiting? ___ What time? ___<br>If plans change, call ___.</p>
<p>After the visit, ask Mom how it went before agreeing on the next date.</p>
<p><a href="/#planning-respite">Read the first-visit checklist</a></p>
`.trim();

const BURNOUT = "caregiver-burnout-signs-causes-recovery";
const DEMENTIA = "choosing-the-right-respite-care-for-someone-with-dementia";
const DEMENTIA_TITLE = "Choosing respite care for someone with dementia";

const guideDescriptions: Record<string, string> = {
  [BURNOUT]: "When caregiving feels overwhelming, identify a difficult part of the week and ask for a specific break.",
  [DEMENTIA]: "Questions to ask about familiar routines, staff training, and safety before arranging a respite visit.",
  [MEDICARE_GUIDE_SLUG]: COVERAGE_OVERVIEW,
};

const burnoutFaqs = [
  { question: "How long does recovery take?", answer: "There’s no fixed timetable. If you’re still feeling overwhelmed, tell a health professional what’s been hardest and how long you’ve felt that way." },
  { question: "Is resentment normal?", answer: "Some caregivers feel resentful at times. It may help to talk with someone you trust about which tasks feel hardest to manage." },
  { question: "What if I cannot afford care?", answer: "Ask your local Area Agency on Aging whether respite support is available, who qualifies and whether there is a waiting list. You can find the agency through the U.S. Eldercare Locator." },
  { question: "How can family help?", answer: "Ask for one specific task. For example, “Could you take Mom to her appointment on Thursday?” If the time is difficult, ask which day would work." },
  { question: "Can the effects last?", answer: "Some people find that stress lingers. If you’re worried about changes in your health, talk with a health professional about what you’ve noticed." },
];

const burnoutBody = `
<p>When caregiving leaves you exhausted, it can be hard to work out what to ask for. Start with one part of the day you’d like help with.</p>
<p>You might notice that you’re putting off calls or struggling to concentrate. This list cannot diagnose burnout. If changes in your mood, sleep or energy concern you, consider talking with a health professional.</p>
<h2>When you need urgent help</h2>
<p><strong>If anyone is in immediate danger, call <a href="tel:911">911</a> in the U.S. For mental health crisis support in the U.S., call or text <a href="tel:988">988</a>.</strong></p>
<h2>Identify a time you need covered</h2>
<p>Which part of the week is hardest to cover? If it’s Thursday afternoon, you could ask, “Could you stay with Dad while I go to my appointment?”</p>
<p>Ask a local caregiver organization about support groups that meet in person or online.</p>
<p><a href="/handbooks/talking-with-siblings-about-sharing-the-load">See how to ask for help with a conversation between siblings</a>.</p>
<h2>Further reading</h2>
<p>The CDC study <a href="https://www.cdc.gov/mmwr/volumes/73/wr/mm7334a2.htm">Changes in Health Indicators Among Caregivers</a> looks at U.S. survey data from two periods.</p>`;

const dementiaBody = `
<p>Which part of the day feels most familiar to the person you care for? Describe it to the person who might help. Ask how they’d keep that routine going during a visit.</p>
<h2>Discuss safety separately</h2>
<p>Before booking, ask who is responsible for an urgent concern and how the program contacts family. If anyone is in immediate danger, call 911 in the U.S. For a concern about care, ask for the program’s reporting procedure and the person responsible for follow-up.</p>
<h2>Ask about routines and training</h2>
<p>Could you walk me through how you’d help if my mother felt uneasy late in the day?</p>
<p>What training have staff completed in dementia care? Can you describe how you would help someone who becomes distressed during a visit?</p>
<h2>Ask about staffing</h2>
<p>Can we meet the person who’ll visit?</p>
<p>Who would come if that person were away?</p>`;

export const RESPITE_OPTIONAL_REFERENCE_SLUG = MEDICARE_GUIDE_SLUG;

/**
 * Payment is not a browsing category on this site, and the stories topic is
 * reserved for first-person accounts rather than practical guides.
 */
function publicTopics(post: BlogPostSummary): BlogPostSummary["topics"] {
  return post.topics.filter((topic) =>
    topic.slug !== "paying-for-care" &&
    (topic.slug !== "caregiver-stories" || post.kindSlug === "story"),
  );
}

export function withRespiteCareSummaryEdits(cmsPost: BlogPostSummary): BlogPostSummary {
  const post = {
    ...cmsPost,
    topics: publicTopics(cmsPost),
    title: cmsPost.slug === DEMENTIA ? DEMENTIA_TITLE : cmsPost.title,
  };
  if (post.slug !== SIBLINGS_GUIDE_SLUG) {
    const description = guideDescriptions[post.slug];
    return description ? { ...post, author: null, dek: description } : post;
  }
  return {
    ...post,
    author: null,
    title: SIBLINGS_TITLE,
    dek: SIBLINGS_DESCRIPTION,
    readTimeMinutes: 2,
    heroImage: {
      sourceUrl: "/assets/respite-sibling-conversation.webp",
      altText: "People of different generations talking around a kitchen table",
    },
  };
}

export function withRespiteCareEditorialEdits(cmsPost: BlogPostFull): BlogPostFull {
  const post = {
    ...cmsPost,
    topics: publicTopics(cmsPost),
    title: cmsPost.slug === DEMENTIA ? DEMENTIA_TITLE : cmsPost.title,
  };
  if (post.slug === SIBLINGS_GUIDE_SLUG) {
    return {
      ...post,
      ...withRespiteCareSummaryEdits(post),
      body: SIBLINGS_GUIDE_BODY,
      metaTitle: SIBLINGS_TITLE,
      metaDescription: SIBLINGS_DESCRIPTION,
      author: null,
      reviewer: null,
      faqs: [],
    };
  }

  const body = {
    [MEDICARE_GUIDE_SLUG]: MEDICARE_GUIDE_BODY,
    [BURNOUT]: burnoutBody,
    [DEMENTIA]: dementiaBody,
  }[post.slug];
  if (!body) return post;
  return {
    ...post,
    body,
    // The CMS alt text for this photo reads as a sales line.
    heroImage: post.slug === DEMENTIA && post.heroImage
      ? { ...post.heroImage, altText: "Grandparents spending time with their granddaughter at home" }
      : post.heroImage,
    author: null,
    reviewer: null,
    dek: guideDescriptions[post.slug],
    metaTitle: post.title,
    metaDescription: guideDescriptions[post.slug],
    faqs: post.slug === BURNOUT ? burnoutFaqs : [],
    readTimeMinutes: Math.max(1, Math.round(body.split(/\s+/).length / 225)),
  };
}
