import { site } from "./site";

// Starter posts, shown only until you publish your own in Supabase (blogs).
// General guidance, not legal or immigration advice. Edit freely, or delete a post
// by removing its object. Content is trusted HTML, styled by .prose-post.
const author = `${site.name} Team`;

export const starterPosts = [
  {
    id: "starter-1",
    slug: "uae-cv-format-guide",
    title: "How to format a CV for UAE employers",
    excerpt: "What UAE recruiters expect to see, what to leave out, and how to lay it out so both software and people can read it.",
    category: "CV Writing",
    author_name: author,
    published_at: "2026-11-24T08:00:00Z",
    updated_at: "2026-11-24T08:00:00Z",
    image_url: null,
    content: `
<div class="tldr-box"><p><strong>Short version:</strong> keep it to one or two clean pages, use plain headings, put your most recent role first, and add the personal details UAE recruiters usually look for: nationality, visa status and notice period.</p></div>
<p>A CV that works in London or New York can still miss the mark in Dubai or Abu Dhabi. The basics are the same, but UAE employers often expect a few extra details, and many of them screen CVs with software before a person reads a word.</p>
<h2>Start with a simple, scannable layout</h2>
<ul>
<li><strong>One column.</strong> Tables, text boxes and two-column templates often scramble when software reads them.</li>
<li><strong>Standard headings.</strong> "Experience", "Education" and "Skills" are read correctly. Creative headings are not.</li>
<li><strong>Reverse chronological order.</strong> Most recent job first.</li>
<li><strong>Length.</strong> One page early in your career, two pages for most experienced professionals.</li>
</ul>
<h2>Personal details recruiters in the UAE look for</h2>
<p>Unlike in some markets, it is common to state your <strong>nationality</strong>, <strong>current visa status</strong> (for example, employment visa, visit visa or residence visa) and <strong>notice period</strong> near the top. It saves a recruiter a phone call and shows you understand local hiring. Keep it to a single compact line, not a block of text.</p>
<h2>Should you add a photo?</h2>
<p>It depends on the industry and employer. Some companies expect a professional headshot, while many multinational employers prefer none. If you are unsure, check how people in your target company present themselves on LinkedIn, or ask before you decide.</p>
<h2>Write achievements, not duties</h2>
<p>"Responsible for sales" tells a recruiter nothing. "Grew regional sales by 18% in 12 months across three Emirates" does. Use real numbers: revenue, team size, budget, time saved. If you do not have a number, describe the scope.</p>
<div class="callout-box"><p>Only claim what is true. Gulf employers verify degrees, certificates and past employers, so accuracy protects you.</p></div>
<h2>Match the job ad</h2>
<p>Read the advert and mirror its key terms where they genuinely describe your experience. This is what applicant tracking systems look for. Not sure how your CV scores? Try the free checker below.</p>
<p><a class="cta-btn" href="/ats-checker">Check your CV free</a></p>`,
  },
  {
    id: "starter-2",
    slug: "saudization-and-your-cv",
    title: "Saudization and your CV: what to know before applying in Saudi Arabia",
    excerpt: "How localisation targets shape hiring in the Kingdom, and how to present your experience so it lands with Saudi employers.",
    category: "Saudi Arabia",
    author_name: author,
    published_at: "2026-11-26T08:00:00Z",
    updated_at: "2026-11-26T08:00:00Z",
    image_url: null,
    content: `
<div class="tldr-box"><p><strong>Short version:</strong> Saudi employers work within localisation targets, so expat candidates stand out by showing specialist skills, relevant certifications and measurable results that are hard to replace.</p></div>
<p>Saudization is the Kingdom's programme to increase the share of Saudi nationals working in the private sector. Rules and targets differ by industry and company size and they change over time, so treat this article as general background and check current requirements for your sector.</p>
<h2>What it means for your application</h2>
<p>You are not excluded because you are an expat. Many Saudi employers continue to hire international professionals, especially for specialised, senior and technical roles. But employers need to justify those hires, which makes your CV's job easier to define: show clearly what you bring that is scarce.</p>
<h2>How to present your experience</h2>
<ul>
<li><strong>Lead with specialisation.</strong> Name the systems, standards, sectors and certifications you work with.</li>
<li><strong>Quantify your impact.</strong> Projects delivered, budget managed, cost reduced, people trained.</li>
<li><strong>Show knowledge transfer.</strong> Mentoring, training and building local teams are valued and relevant.</li>
<li><strong>Be clear on logistics.</strong> State your current location, visa or residence status and notice period.</li>
</ul>
<h2>Match the market, not a template</h2>
<p>Look at job ads from Riyadh, Jeddah and Dammam for your role. Notice the language, the qualifications they list first and the level of seniority. Reflect that wording honestly in your CV and LinkedIn profile.</p>
<div class="callout-box"><p>Degree attestation, professional registrations and license requirements vary by profession. Confirm what applies to you before you apply.</p></div>
<p>Want a second pair of eyes on how your CV reads for Saudi employers?</p>
<p><a class="cta-btn" href="/cv-writing-saudi-arabia">CV writing for Saudi Arabia</a></p>`,
  },
  {
    id: "starter-3",
    slug: "why-cvs-fail-ats",
    title: "Why your CV gets rejected by ATS, and how to fix it",
    excerpt: "Five common formatting and keyword mistakes that stop a good CV from reaching a human reader.",
    category: "ATS Tips",
    author_name: author,
    published_at: "2026-11-27T08:00:00Z",
    updated_at: "2026-11-27T08:00:00Z",
    image_url: null,
    content: `
<div class="tldr-box"><p><strong>Short version:</strong> most ATS rejections come from layout that software cannot read and keywords that do not match the job. Both are fixable in an afternoon.</p></div>
<p>An applicant tracking system (ATS) reads your CV, turns it into structured data and ranks it against the job. If it reads your CV badly, a recruiter may never see it, however strong your experience is.</p>
<h2>1. Tables, columns and text boxes</h2>
<p>Fancy layouts often read out of order. A job title can end up under the wrong company. Use a single column with normal paragraphs and bullet points.</p>
<h2>2. Headers and footers</h2>
<p>Some systems ignore them. Do not put your name, phone number or email only in the header. Place them in the body of the document.</p>
<h2>3. Icons, graphics and skill bars</h2>
<p>Software cannot read a five-dot skill rating. Write the skill as text instead, for example "Advanced Excel, financial modelling".</p>
<h2>4. Missing keywords</h2>
<p>If the advert asks for "stakeholder management" and your CV says "worked with teams", the match is weaker. Where it is true, use the employer's own wording for your skills and tools.</p>
<h2>5. Unusual file types and names</h2>
<p>Send a PDF or Word file unless the employer asks for something else, and name it clearly, for example <em>Firstname-Lastname-CV.pdf</em>. Avoid scanned images of a CV, which contain no readable text.</p>
<div class="callout-box"><p>An ATS score is a guide, not a verdict. Use it to find fixable problems, then make sure the CV still reads well for a person.</p></div>
<p>Upload your CV with a job ad and get a score with the fixes that matter most.</p>
<p><a class="cta-btn" href="/ats-checker">Try the free ATS checker</a></p>`,
  },
];
