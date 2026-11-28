// Service page copy. Each entry renders with components/ContentPage.js.
// Shape: { slug, path, name, summary, metaTitle, metaDesc, h1, intro, sections:[{h, p?, items?:[[title, text]]}], included:[], faqs:[[q,a]], related:[{href,label}], cta:{label,msg} }

export const services = [
  {
    slug: "ats-cv-writing",
    path: "/services/ats-cv-writing",
    name: "CV writing",
    summary: "A clean, ATS-friendly CV written around the job you want, with a cover letter included.",
    metaTitle: "Professional CV Writing Service for UK Job Seekers",
    metaDesc: "Professional, ATS-friendly CV writing for UK job seekers. Written around your target role, with a cover letter included. PDF and Word files.",
    h1: "Professional CV writing for UK job seekers",
    intro: "We rewrite your CV so software can read it and a recruiter wants to keep reading. Every CV is built around the job you are targeting, not a generic template.",
    sections: [
      { h: "What you get", items: [
        ["A clean, single-column CV", "No tables, text boxes or graphics that confuse parsers. Standard headings so every detail lands in the right place."],
        ["Keywords from your target jobs", "We study the job ads you send and work the real terms into your profile, skills and experience, only where they are true for you."],
        ["Achievements, not duties", "Each role is rewritten around what changed because of your work, with numbers wherever you have them."],
        ["UK conventions", "Concise, two pages where possible, UK spelling, and no photo or personal details that UK employers do not expect."],
      ]},
      { h: "Who it suits", p: "Graduates starting out, professionals changing jobs or sectors, people returning after a break, and senior leaders aiming higher. If your CV is getting few replies, the format and the keywords are usually the first things to fix." },
      { h: "How it works", items: [
        ["Share your details", "Send your current CV, your target role and two or three job ads on WhatsApp or by email."],
        ["First draft", `Delivered within the time shown on your package.`],
        ["Revisions", "Ask for changes until it says what you want it to say."],
        ["Final files", "PDF for applying, Word for editing, and tips on where to apply."],
      ]},
    ],
    included: ["Cover letter included with CV packages", "PDF and Word files", "Revisions included"],
    faqs: [
      ["Do you write from scratch or edit my CV?", "Both. We start from your current CV and your target jobs, then rewrite what needs rewriting. Nothing is invented: if a detail is not in what you send us, we ask you."],
      ["Will you add a photo?", "In the UK a photo is not expected on a CV, so we leave it off unless your industry is an exception."],
      ["Is a cover letter included?", "Yes. CV and Complete packages include a cover letter and a thank-you note."],
    ],
    related: [{ href: "/prices", label: "See prices" }, { href: "/ats-checker", label: "Free ATS score checker" }, { href: "/services/linkedin-optimisation", label: "LinkedIn profile writing" }],
    cta: { label: "Order my CV", msg: "Hi, I want a professional CV." },
  },
  {
    slug: "linkedin-optimisation",
    path: "/services/linkedin-optimisation",
    name: "LinkedIn profile writing",
    summary: "Headline, About section and keywords so recruiters find you and your profile matches your CV.",
    metaTitle: "LinkedIn Profile Writing Service for UK Professionals",
    metaDesc: "LinkedIn headline, About section, skills and keywords rewritten so UK recruiters can find you. Matched to your CV and target roles.",
    h1: "LinkedIn profile writing that recruiters can find",
    intro: "Recruiters search LinkedIn by job title, skill and location before they ever open a CV. We rewrite your profile so it shows up for the searches that matter to you.",
    sections: [
      { h: "What we rewrite", items: [
        ["Headline", "More than your job title: the role you want and your strongest skills, in the space LinkedIn allows."],
        ["About section", "A short, direct summary that opens with what you do and who you do it for, then proves it."],
        ["Experience and skills", "Bullets aligned with your CV and skills ordered so the ones recruiters search for come first."],
        ["Profile settings", "Location, open-to-work visibility and Featured section set up to suit your search."],
      ]},
      { h: "Why match it to your CV", p: "Recruiters often check your LinkedIn after they read your CV. If the two tell different stories, trust drops. We write both from the same source so dates, titles and achievements agree." },
    ],
    included: ["Complete profile rewrite", "Delivered as text you paste into LinkedIn, with a short guide", "Amendments included"],
    faqs: [
      ["Do you need my LinkedIn password?", "No. We never ask for your password. We work from your current profile text and your CV, and you paste the new text in yourself."],
      ["Will this guarantee more recruiter messages?", "No one can promise that. A clearer profile with the right keywords makes you easier to find and easier to say yes to."],
    ],
    related: [{ href: "/prices", label: "See prices" }, { href: "/services/ats-cv-writing", label: "CV writing" }],
    cta: { label: "Improve my LinkedIn", msg: "Hi, I want my LinkedIn profile written." },
  },
  {
    slug: "academic-cv-writing",
    path: "/services/academic-cv-writing",
    name: "Academic CV writing",
    summary: "A structured academic CV for research, lecturing, fellowship and PhD applications.",
    metaTitle: "Academic CV Writing Service for Researchers and Lecturers",
    metaDesc: "Academic CV writing for PhD, postdoc, lecturer and research roles. Publications, teaching, grants and conferences set out clearly.",
    h1: "Academic CV writing for researchers and lecturers",
    intro: "An academic CV is longer and more structured than a standard CV. We organise your research, teaching and funding so a hiring panel can see your strengths quickly.",
    sections: [
      { h: "What we organise", items: [
        ["Education and research focus", "Your degrees, thesis or research areas and supervisors set out clearly at the top."],
        ["Publications and presentations", "Consistent formatting for papers, chapters, conference talks and posters, with the strongest first."],
        ["Teaching and supervision", "Modules taught, student numbers and any teaching qualifications."],
        ["Grants, awards and service", "Funding, prizes, reviewing and committee work, so your wider contribution is visible."],
      ]},
      { h: "Who it suits", p: "PhD students and graduates, postdoctoral researchers, lecturers and professors, and academics moving into industry who need a shorter, results-led CV instead." },
    ],
    included: ["Academic CV in PDF and Word", "Consistent referencing style for your field", "Amendments included"],
    faqs: [
      ["How long will my academic CV be?", "It depends on your career stage and the role. Early-career CVs are usually shorter. We aim for as long as needed and no longer."],
      ["Can you also write a version for industry jobs?", "Yes. If you are leaving academia we can write a short, results-led CV from the same facts."],
    ],
    related: [{ href: "/prices", label: "See prices" }, { href: "/services/ats-cv-writing", label: "CV writing" }],
    cta: { label: "Order my academic CV", msg: "Hi, I want an academic CV." },
  },
  {
    slug: "ai-portfolio-website",
    path: "/services/ai-portfolio-website",
    name: "AI portfolio website",
    summary: "A personal site with your work, your story and an AI assistant that answers recruiter questions.",
    metaTitle: "AI Portfolio Website for Professionals",
    metaDesc: "A personal portfolio website with your work, your story and an AI assistant that answers recruiter questions.",
    h1: "An AI portfolio website that works while you sleep",
    intro: "A one-page link you can put on your CV, LinkedIn and emails. It shows your work, tells your story and lets visitors ask questions that an AI assistant answers from your real background.",
    sections: [
      { h: "What is included", items: [
        ["A designed personal site", "Fast, mobile-friendly and written around the role you want."],
        ["An AI assistant trained on your background", "Visitors can ask about your experience, tools and availability. It answers only from what you approve."],
        ["Your own domain", "Set up on a custom address such as yourname.com."],
        ["Your CV, one tap away", "Visitors can download your current CV from the site."],
      ]},
      { h: "Who benefits most", p: "Designers, developers, marketers, consultants, sales leaders and anyone whose work can be shown. If your best evidence does not fit on two pages, a portfolio site lets you show it." },
    ],
    included: ["Personal website", "AI assistant trained on your approved information", "CV download and contact options"],
    faqs: [
      ["Is this just a website template?", "No. The content is written for the role you want and structured for how recruiters and clients read."],
      ["How much does it cost?", "Pricing depends on what you need. Message us with your goals and we will quote you in GBP."],
    ],
    related: [{ href: "/prices", label: "See prices" }, { href: "/services/ats-cv-writing", label: "CV writing" }],
    cta: { label: "Plan my portfolio", msg: "Hi, I want an AI portfolio website." },
  },
];

export const allPages = [...services];
