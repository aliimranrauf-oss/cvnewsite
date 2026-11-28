import { site } from "./site";

// Starter posts, shown only until you publish your own in Supabase (blogs).
// General guidance, not legal or immigration advice. Edit freely, or delete a post
// by removing its object. Content is trusted HTML, styled by .prose-post.
const author = `${site.name} Team`;

export const starterPosts = [
  {
    id: "starter-1",
    slug: "uk-cv-format-guide",
    title: "How to format a CV for UK employers",
    excerpt: "What UK recruiters expect to see, what to leave out, and how to lay it out so both software and people can read it.",
    category: "CV Writing",
    author_name: author,
    published_at: "2026-11-24T08:00:00Z",
    updated_at: "2026-11-24T08:00:00Z",
    image_url: null,
    content: `
<div class="tldr-box"><p><strong>Short version:</strong> keep it to two clean pages, use plain headings, put your most recent role first, and leave out your photo and personal details such as date of birth.</p></div>
<p>A CV that works in one country can miss the mark in another. UK recruiters read quickly, and many employers screen CVs with software before a person reads a word. A clear, honest, well-ordered CV gives you the best chance.</p>
<h2>Start with a simple, scannable layout</h2>
<ul>
<li><strong>One column.</strong> Tables, text boxes and two-column templates often scramble when software reads them.</li>
<li><strong>Standard headings.</strong> "Profile", "Experience", "Education" and "Skills" are read correctly. Creative headings are not.</li>
<li><strong>Reverse chronological order.</strong> Most recent job first.</li>
<li><strong>Length.</strong> Two pages is the usual limit for most roles. Early-career candidates can often fit one.</li>
</ul>
<h2>What to leave out</h2>
<p>UK CVs normally do not include a photo, date of birth, marital status or nationality. Employers are expected to focus on skills and experience, so these details add nothing and can cause problems. A few industries, such as acting and modelling, are exceptions.</p>
<h2>What to put at the top</h2>
<p>Your name, city, phone number, email address and a link to your LinkedIn profile. A short profile of three or four lines comes next: who you are, what you are best at and one result.</p>
<h2>Write achievements, not duties</h2>
<p>"Responsible for sales" tells a recruiter nothing. "Grew regional sales by 18% in 12 months across three counties" does. Use real numbers: revenue, team size, budget, time saved. If you do not have a number, describe the scope.</p>
<div class="callout-box"><p>Only claim what is true. Employers check qualifications and past roles, so accuracy protects you.</p></div>
<h2>Use UK conventions</h2>
<p>Use UK spelling, list your degree classification (for example 2:1) and state A-levels or GCSEs only if they are relevant. References can simply say "available on request".</p>
<h2>Match the job ad</h2>
<p>Read the advert and mirror its key terms where they genuinely describe your experience. This is what applicant tracking systems look for. Not sure how your CV scores? Try the free checker.</p>
<p><a class="cta-btn" href="/ats-checker">Check your CV free</a></p>`,
  },
  {
    id: "starter-2",
    slug: "why-cvs-fail-ats",
    title: "Why your CV gets rejected by ATS, and how to fix it",
    excerpt: "Five common formatting and keyword mistakes that stop a good CV from reaching a human reader.",
    category: "ATS Tips",
    author_name: author,
    published_at: "2026-11-26T08:00:00Z",
    updated_at: "2026-11-26T08:00:00Z",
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
  {
    id: "starter-3",
    slug: "uk-cover-letter-guide",
    title: "How to write a cover letter that actually gets read",
    excerpt: "A simple structure for a one-page UK cover letter that supports your CV instead of repeating it.",
    category: "Cover Letters",
    author_name: author,
    published_at: "2026-11-27T08:00:00Z",
    updated_at: "2026-11-27T08:00:00Z",
    image_url: null,
    content: `
<div class="tldr-box"><p><strong>Short version:</strong> keep it to one page, address a named person if you can, and use three short paragraphs: why this job, why you, and what happens next.</p></div>
<p>A cover letter is your chance to explain what your CV cannot: why you want this role at this company and why you are a good fit. A generic letter is easy to spot. A specific one stands out.</p>
<h2>A simple structure</h2>
<ul>
<li><strong>Opening.</strong> Name the role and say why it interests you, in one or two sentences.</li>
<li><strong>Your strongest evidence.</strong> Pick two or three achievements that match the job ad and explain the result.</li>
<li><strong>Close.</strong> Say you would welcome an interview and thank the reader for their time.</li>
</ul>
<h2>Tips that make a difference</h2>
<ul>
<li>Address the letter to a named person. "Dear Ms Patel" beats "To whom it may concern". If you cannot find a name, "Dear Hiring Manager" is fine.</li>
<li>Do not repeat your CV line by line. Add context and reasons.</li>
<li>Show that you know the company: a product, a recent project or a value you share.</li>
<li>Keep the tone professional but natural. Write as you would speak in an interview.</li>
</ul>
<div class="callout-box"><p>Check the spelling of the company name, the role title and the contact name before you send. Small errors suggest carelessness.</p></div>
<h2>Send it with the right CV</h2>
<p>A strong letter works best next to a CV that matches the job. If you are not sure your CV is ready, get a free score first.</p>
<p><a class="cta-btn" href="/ats-checker">Check your CV free</a></p>`,
  },
];
