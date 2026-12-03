import { site } from "./site";
const n = site.legalName;
const mail = site.email;

// Shared disclaimers: used on /disclaimer, in the Terms and on the About page.
export const disclaimers = [
  ["Not affiliated with Oxford", [
    `${site.name} is an independent business. This website is not affiliated with, endorsed by, or connected to Oxford City Council, the University of Oxford, Oxford University Press or any other government authority or institution. The word "Oxford" in our name does not imply any such connection.`,
  ]],
  ["Results are not guaranteed", [
    "We do not guarantee job interviews, job offers, or employment. Results depend on many factors including your experience, the job market, and how you use the tools and documents we provide. Any ATS score is an estimate only.",
  ]],
  ["AI and content disclaimer", [
    "Some content, tools and features on this website are generated or supported by artificial intelligence. Please review and edit all documents before using them. We are not responsible for inaccuracies in AI-generated content.",
  ]],
  ["Not professional advice", [
    "The tools and content on this website are for informational and self-help purposes only. They do not constitute professional career advice, legal advice, or employment counselling.",
  ]],
];

// Draft policies. Have them reviewed by a lawyer or accountant before you take payments.
export const legal = {
  privacy: {
    title: "Privacy Policy",
    intro: `${n} ("we", "us") writes CVs, LinkedIn profiles and portfolio websites. This policy explains what personal data we collect, why, and the choices you have.`,
    sections: [
      ["What we collect", [
        "When you use the free ATS checker: your name, email, optional WhatsApp number, the job title you enter, and the score we calculate. The CV file you upload is read once to produce your score and is not stored by us.",
        "When you buy a service: the CV, job ads, LinkedIn details and other information you send us on WhatsApp, email or through our forms, so we can do the work.",
        "When you send an enquiry or order request through our contact form: your name, email, optional phone or WhatsApp number, the service and package you choose, your target role and your message. We use this only to reply and to handle your order.",
        "When you use the website chat assistant: the messages you type, so the assistant can answer you. The assistant is an AI service provided by Google (Gemini), so your messages are processed by Google to produce replies. Please do not share sensitive documents or personal identifiers in the chat. If you choose to leave your name, email or phone number in the chat, we use it only to reply to you.",
        "When you leave a review: your name, country, optional job title or company, your rating and review text, plus your order number and phone or email. The order number and contact details are private and used only to confirm you are a real client. Your name, country and review text are shown on the site once approved.",
        "When you visit the site: basic usage data such as pages viewed, device type and approximate location, collected through analytics tools.",
      ]],
      ["How we use it", [
        "To produce your ATS score and report, deliver the services you ordered, reply to your messages, and send you follow-up information about your CV score and our services. You can opt out of marketing messages at any time.",
        "To keep the site secure, prevent abuse and understand which pages are useful.",
      ]],
      ["Who processes data for us", [
        "We use trusted service providers to run the site: hosting and analytics (Vercel), database storage (Supabase), AI processing of CV text when the AI checker is turned on (Anthropic), messaging (WhatsApp), and payment processing (such as Payoneer). They process data only to provide their service to us.",
        "Some of these providers are located outside your country, so your data may be transferred internationally. We take reasonable steps to protect it.",
        "We do not sell your personal data.",
      ]],
      ["How long we keep it", [
        "Checker leads are kept until you ask us to delete them or for 24 months, whichever is sooner. Client project files are kept while we work with you and for a reasonable period afterwards so we can handle revisions. You can ask us to delete them sooner.",
      ]],
      ["Your rights", [
        `You can ask us to access, correct or delete your personal data, or to stop contacting you, by emailing ${mail}. We aim to follow the data protection laws that apply to you, including the UK GDPR and the Data Protection Act 2018 for clients in the UK.`,
      ]],
      ["Cookies and analytics", [
        "We use analytics to count visits and see which pages are used. We do not use analytics to identify you personally.",
      ]],
      ["Changes", [`We may update this policy. The date at the top shows when it last changed.`]],
      ["Contact", [`Questions about your data: ${mail}.`]],
    ],
  },
  terms: {
    title: "Terms of Service",
    intro: `These terms apply when you use ${site.name} or buy services from ${n}. By ordering or using the site you agree to them.`,
    sections: [
      ["Our services", [
        "We provide ATS-friendly CV writing, cover letters, LinkedIn profile optimisation, AI portfolio websites and related services as described on the site and in the package you choose. Details such as revision rounds and delivery time are listed on each package.",
        "We plan to add more services over time, including personal AI chatbot setup and other career services. Features marked as coming soon are not yet available and may change before launch.",
      ]],
      ["Fair use", [
        "Our services are provided for personal, lawful use. Please do not ask us to include false information, resell our work, or use the site or our tools in an abusive or automated way. We may limit or decline requests that are unreasonable or put our service at risk.",
      ]],
      ["Your information must be true", [
        "You are responsible for the accuracy of the information you give us. We write from the facts you provide and will not add qualifications, employers or experience you do not have. Please do not ask us to.",
      ]],
      ["Delivery and revisions", [
        "Delivery times start when we have received payment and all the information we need. Revision rounds cover changes to the content and wording within the original scope. Requests that change the scope, such as a different target role, may be charged as a new project.",
      ]],
      ["Prices and payment", [
        "Prices are shown in GBP and are payable in advance by the payment link we send you, unless we agree otherwise in writing. Fees charged by your bank or payment provider are your responsibility.",
      ]],
      ["Ownership", [
        "After full payment, you own the final CV, LinkedIn text and portfolio content we create for you. We may keep a copy to provide revisions and support. We will not publish your work or use it as a sample without your written permission, and any sample is anonymised.",
      ]],
      ["Portfolio websites and domains", [
        "Hosting, domain registration and renewal costs are explained before you order. Domains registered for you remain under your control. We are not responsible for outages of third-party providers.",
      ]],
      ...disclaimers,
      ["Limitation of liability", [
        `To the extent the law allows, our total liability for any claim relating to a service is limited to the amount you paid for that service. We are not liable for indirect losses such as lost job opportunities or income.`,
      ]],
      ["Governing law", [`These terms are governed by ${site.governingLaw}. If you have a complaint, contact us first at ${mail} and we will try to resolve it.`]],
      ["Changes", ["We may update these terms. The version that applies to you is the one in force when you ordered."]],
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    intro: `Please read these notices about ${site.name}, our services and our free tools.`,
    sections: disclaimers,
  },
  refund: {
    title: "Refund Policy",
    intro: "We want you to be happy with your work. Because we create custom documents, refunds depend on how far the project has gone.",
    sections: [
      ["Before we start", ["If you cancel before we begin work, you get a full refund."]],
      ["After we start, before the first draft", ["If you cancel after we begin but before we send the first draft, you get a 50% refund."]],
      ["After the first draft", [
        "Once you have received a draft, the work has been delivered and we cannot offer a refund. You can use your revision rounds to get it right. If you are not satisfied after your revisions, contact us and we will try to resolve it.",
      ]],
      ["If we cannot deliver", ["If we are unable to complete your order, or we miss the delivery time on your package without a reason you agreed to, you can choose a full refund."]],
      ["Portfolio websites", ["Portfolio website work follows the same stages: full refund before we start, 50% after we start and before the first version, and no refund after the first version is delivered. Third-party costs such as domain registration are non-refundable once purchased."]],
      ["How to ask", [`Email ${mail} or message us on WhatsApp with your order details. We reply within 2 business days and send approved refunds to the original payment method.`]],
    ],
  },
};
