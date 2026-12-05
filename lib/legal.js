import { MAIL, ADDRESS, BRAND } from './site';

export const LEGAL_UPDATED = '5 December 2026';

export const PRIVACY = {
  path: '/privacy/',
  crumb: 'Legal',
  title: 'Privacy Policy',
  description: 'How BIZEASE SOLUTIONS collects, uses and protects the information you share through this website, our forms, email and WhatsApp.',
  lead: 'What we collect, why we collect it, who sees it and the choices you have. Written in plain language.',
  summary: [
    'We collect only what you send us or what a browser shares automatically when you visit.',
    'We use it to reply to you, deliver our services and handle job applications. We do not sell personal information.',
    'Calculators, the CV builder and the budget planner run in your browser. What you type there stays on your device.',
    'We do not currently run advertising or analytics trackers on this website.',
    'You can ask us to correct or delete your information by emailing ' + MAIL + '.',
  ],
  sections: [
    { id: 'who', h: 'Who we are', p: [
      `${BRAND} is a business consultancy based in ${ADDRESS}. This policy covers this website, the forms on it, and the emails and WhatsApp messages you exchange with us. In this policy, "we", "us" and "our" mean ${BRAND}.`,
      `You can reach us at ${MAIL}.`] },
    { id: 'collect', h: 'Information we collect', p: ['The information depends on how you use the website.'], ul: [
      'Enquiry form: your name, email address, phone number, the service you are interested in and your message.',
      'Job applications: your name, contact details, the details you type and the CV file you attach.',
      'Email and WhatsApp: whatever you send us, including your number or address and any documents you share.',
      'Technical data: our hosting provider may keep standard server logs, such as IP address, browser type, pages requested and the time of the request.',
      'Engagement records: if you become a client, the business, tax and financial documents you give us so that we can do the work.'] },
    { id: 'device', h: 'Tools that run in your browser', p: [
      'The calculators, checklists, document makers, CV builder, budget planner and "my business profile" run on your device. The numbers and text you enter in them are not sent to us.',
      'Some tools save your entries in your browser storage so that they are still there when you return. That data stays on your device. You can remove it with the delete or reset option in the tool, or by clearing your browser data.',
      'The BIZBOT assistant keeps the current conversation in your browser session. It is cleared when you close the tab or reset the chat. If the AI mode of BIZBOT is switched on, the messages you type are sent to the AI service connected for that purpose so that it can write a reply. Please do not type passwords, card numbers or other sensitive details into the chat.'] },
    { id: 'cookies', h: 'Cookies and tracking', p: [
      'We do not currently use advertising cookies or analytics trackers on this website. Your browser may store small items needed for the site and tools to work, such as the saved tool data described above.',
      'If we add analytics or similar tools in future, we will update this page before we do.'] },
    { id: 'use', h: 'How we use information', ul: [
      'To reply to enquiries and prepare proposals.',
      'To deliver the services you ask for and to keep records of that work.',
      'To consider job applications and contact applicants.',
      'To keep the website secure, find faults and improve it.',
      'To meet legal, tax and professional obligations.'], p: ['We do not sell your personal information.'] },
    { id: 'share', h: 'Who we share it with', p: ['We share information only where it is needed, and only as far as is needed.'], ul: [
      'Service providers that run the website and its forms: our hosting provider, and a form service that passes form submissions to our email inbox.',
      'Third-party content loaded in your browser: web fonts from Google Fonts and some images from Unsplash. Your browser contacts those servers directly, so they can see technical data such as your IP address.',
      'Licensed professionals and partners, for example local advisers abroad, when your engagement needs them. We tell you who they are and share only what the work requires.',
      'Authorities and advisers, where the law requires it or to protect legal rights.',
      'WhatsApp, if you choose to message us there. WhatsApp handles those messages under its own terms.'] },
    { id: 'transfer', h: 'Where information is processed', p: [
      'Our providers may process information on servers in countries other than Pakistan. We choose providers that we consider reputable, but we do not control their systems.'] },
    { id: 'keep', h: 'How long we keep it', p: [
      'We keep information only as long as we need it for the purpose it was given, including any legal, tax or professional record-keeping duty. After that we delete it or put it beyond everyday use. Client records are kept for as long as our engagement and the related legal duties require.'] },
    { id: 'security', h: 'Keeping it safe', p: [
      'We use reasonable measures to protect information, and we limit client records to the people who need them. No website, email or storage system is completely secure, so please do not send passwords, card numbers or banking credentials through the forms or by email. If you need to share a sensitive document, ask us for a safer way first.'] },
    { id: 'rights', h: 'Your choices', p: [
      `You can ask us to tell you what we hold about you, correct it, or delete it by emailing ${MAIL}. We may need to confirm who you are first, and we may have to keep some records where the law requires it. You can also ask us to stop contacting you.`] },
    { id: 'links', h: 'Links to other sites', p: [
      'This website links to official authorities and other websites. We do not control them and are not responsible for their content or privacy practices.'] },
    { id: 'children', h: 'Children', p: [
      'This website is for business use and is not directed at children. If you believe a child has sent us personal information, email us and we will delete it.'] },
    { id: 'changes', h: 'Changes to this policy', p: [
      `We may update this policy as the website or our practices change. The date at the top shows when it was last updated. Please check it from time to time.`] },
    { id: 'contact', h: 'Contact us', p: [
      `Questions about this policy or your information: ${MAIL}, ${ADDRESS}.`] },
  ],
  other: { href: '/terms/', label: 'Terms of Service' },
};

export const TERMS = {
  path: '/terms/',
  crumb: 'Legal',
  title: 'Terms of Service',
  description: 'The terms for using the BIZEASE SOLUTIONS website, calculators, checklists and tools, and how they relate to our client engagements.',
  lead: 'The rules for using this website and its tools, and what they do and do not cover.',
  summary: [
    'The website, calculators, checklists and charts give general information. They are not legal, tax or financial advice.',
    'Rules, rates and dates change. Always confirm with the official authority or an adviser before you rely on a result.',
    'Our services are provided under a separate written scope. This page does not create a client relationship.',
    'We are an independent consultancy and are not part of any government body.',
  ],
  sections: [
    { id: 'accept', h: 'Using this website', p: [
      `These terms apply when you use the ${BRAND} website. By using it, you agree to them. If you do not agree, please do not use the website.`] },
    { id: 'info', h: 'General information only', p: [
      'Articles, guides, checklists, charts, comparisons and calendars on this website are general information. They are not legal, tax, accounting or financial advice, and they do not take your particular facts into account.',
      'Laws, forms, fees, rates and deadlines change, and authorities can extend or amend them. We aim to be accurate and say where our information comes from, but we cannot promise that every page is complete or current. Confirm the position with the official authority or a qualified adviser before you act.'] },
    { id: 'tools', h: 'Calculators and tools', p: [
      'Calculators and document makers give estimates based on the inputs you enter and standard rules. They may not include every relief, allowance, exemption or special case. You are responsible for checking a result before you use it in a return, a contract, a payment or any other decision.',
      'Documents you create with our tools are drafts. Review them, and take advice where the stakes are high, before you sign or send them.'] },
    { id: 'engage', h: 'Our services and engagements', p: [
      'We provide services only under a written scope agreed with you. If an engagement letter or proposal and these terms differ, the engagement letter or proposal applies to that work.',
      'Where the law requires a licensed accountant, lawyer, tax agent or other professional to sign or file, we coordinate with a qualified person, and that person is responsible for that work.',
      'We do not issue licences, registrations or approvals ourselves, and we do not guarantee that an authority will grant or process one.'] },
    { id: 'independent', h: 'Independence', p: [
      `${BRAND} is an independent consultancy. We are not affiliated with, endorsed by or acting for any government body or regulator. Names of authorities are used only to describe what they do.`] },
    { id: 'conduct', h: 'Acceptable use', p: ['When you use the website you agree not to:'], ul: [
      'give false or misleading information in forms or applications;',
      'attempt to break, overload, scan or gain unauthorised access to the website or its systems;',
      'upload or send malicious code;',
      'copy content in bulk, for example by automated scraping, without our written permission;',
      'use the website in a way that breaks the law or the rights of others.'] },
    { id: 'ip', h: 'Content and ownership', p: [
      `The text, design, logos, tools and other content on this website belong to ${BRAND} or its licensors. You may view the website, and print or save checklists and results for your own business use. You may not republish or sell our content, or use our name and logo, without our written permission.`] },
    { id: 'third', h: 'Third-party links and services', p: [
      'Links to authorities and other websites are provided for convenience. We do not control them and are not responsible for them. Messaging through WhatsApp or email is subject to the terms of those services.'] },
    { id: 'asis', h: 'No warranty', p: [
      'The website is provided "as is" and "as available". To the extent the law allows, we do not give any warranty that it will be uninterrupted, error-free or suitable for your purpose.'] },
    { id: 'liability', h: 'Limit of liability', p: [
      'To the extent the law allows, we are not liable for any indirect or consequential loss, or for loss that results from relying on general information, an estimate or a draft from this website without checking it. Nothing in these terms excludes liability that cannot be excluded by law.'] },
    { id: 'privacy', h: 'Privacy', p: [
      'Our Privacy Policy explains how we handle information. It forms part of how you use this website.'] },
    { id: 'changes', h: 'Changes', p: [
      'We may change the website, its tools and these terms at any time. The date at the top shows when these terms were last updated. Continued use after a change means you accept the updated terms.'] },
    { id: 'law', h: 'Governing law', p: [
      'These terms are governed by the laws of Pakistan.'] },
    { id: 'contact', h: 'Contact us', p: [
      `Questions about these terms: ${MAIL}, ${ADDRESS}.`] },
  ],
  other: { href: '/privacy/', label: 'Privacy Policy' },
};
