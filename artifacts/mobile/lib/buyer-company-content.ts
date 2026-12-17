export type BuyerCompanySection = {
  heading: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
};

export type BuyerCompanyPage = {
  title: string;
  summary: string;
  sections: readonly BuyerCompanySection[];
};

export const buyerCompanyMetrics = [
  { value: '5+', label: 'Years active' },
  { value: '40+', label: 'Countries served' },
  { value: '30+', label: 'Products exported' },
  { value: '98%', label: 'Client satisfaction' },
] as const;

export { buyerExportCategories } from './buyer-export-categories.ts';

export const buyerCompanyPages = {
  about: {
    title: 'About Us',
    summary: 'Rooted in Punjab. Built for the world.',
    sections: [
      {
        heading: 'Who we are',
        paragraphs: [
          'OG Exports (Private) Limited is a Pakistan-based agricultural trading and export company. We connect buyers with agricultural products sourced from Pakistan and support trade from product selection through export coordination.',
          'Our head office is in Depalpur City, Punjab, in Pakistan’s rice and wheat belt. The company describes its approach as maintaining close relationships with producers and managing the supply chain from source to port.',
        ],
      },
      {
        heading: 'What we export',
        paragraphs: [
          'Our export portfolio spans 12 main categories. Product availability, exact specifications, grades, packaging and origin are confirmed for each quotation or accepted order.',
        ],
      },
      {
        heading: 'How we work',
        bullets: [
          'Source selection and product specification',
          'Quality grading and testing where agreed for the product or order',
          'Export documentation and shipment coordination',
          'Port loading and delivery under the trade terms confirmed for each order',
        ],
      },
      {
        heading: 'Markets and company profile',
        paragraphs: [
          'OG Exports’ published company profile describes service across the Middle East, Asia, Africa and Europe, including markets such as the UAE, Saudi Arabia, Kuwait, Qatar, Oman, Bahrain, China, Malaysia, Indonesia, Sri Lanka, Bangladesh, Nigeria, Kenya, Tanzania, Egypt, the United Kingdom, Germany, the Netherlands and Spain.',
          'The company reports that it is registered with the Securities and Exchange Commission of Pakistan (SECP) and holds export licensing. Buyers may contact us to request current company and export documentation.',
          'The figures above are company-reported website metrics, not independent certifications or guarantees. They may change as the business and its published profile are updated.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: [
          'For product enquiries, trade discussions or company information, contact OG Exports at info@ogexports.co or visit ogexports.co.',
          'Registered company name: OG Exports (Private) Limited. Business location: Depalpur City, Punjab, Pakistan.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    summary: 'Buyer mobile app · Draft prepared December 17, 2026 · Effective when published.',
    sections: [
      {
        heading: '1. Who is responsible for your information',
        paragraphs: [
          'OG Exports (Private) Limited (“OG Exports”, “we”, “us” or “our”) is responsible for personal information handled through the OG Exports Buyer mobile application and the related buyer services described in this notice. Our privacy contact is info@ogexports.co.',
          'This Policy covers buyer accounts, company profiles, product enquiries, quotation requests, orders, shipment coordination, support and notifications. A separate notice may apply to a website, supplier service or another product.',
        ],
      },
      {
        heading: '2. Information we collect',
        bullets: [
          'Account and contact details, such as your name, business email, phone number, job title, country and account identifiers.',
          'Company and verification information that you submit, such as legal business name, registration details, address, authorized representative information and documents requested for business verification.',
          'Trade information, including product views or selections, enquiry and quotation details, quantities, specifications, destination country and port, delivery dates, payment terms, order records and shipment status.',
          'Payment-related trade records you choose to provide, such as payment method details, bank references or proof of remittance. The Buyer app does not collect card numbers to take payment in the app.',
          'Messages, support requests and files that you choose to send to OG Exports.',
          'Technical and app data needed to operate and secure the service, such as device and app details, IP and session information, error logs, language preferences and push-notification tokens when notifications are enabled.',
        ],
      },
      {
        heading: '3. How we use information',
        bullets: [
          'Create and maintain buyer accounts; verify account or company details; and protect account access.',
          'Show product information and respond to enquiries, quotation requests, orders, delivery instructions and shipment questions.',
          'Coordinate trade documentation, payment instructions and shipment communications for the transaction you request.',
          'Provide support, deliver notifications you enable, troubleshoot errors and maintain app security and service reliability.',
          'Meet contractual, accounting, export-control, recordkeeping and other legal obligations; investigate fraud, misuse or security incidents; and resolve disputes.',
          'Improve the buyer service using operational feedback and service records. We do not sell personal information or use it to deliver third-party advertising.',
        ],
      },
      {
        heading: '4. Legal grounds for processing',
        paragraphs: [
          'Where applicable, we process information to provide the account or trade service you request, perform or take steps toward a contract, comply with legal obligations, protect the service and our users, or pursue legitimate business interests such as security and record accuracy. If a specific feature requires consent, we will request it and you can withdraw it where the law allows.',
        ],
      },
      {
        heading: '5. Service providers and other disclosures',
        paragraphs: [
          'We do not sell your personal information. We share only what is reasonably needed with authorized OG Exports staff; the other party to a trade; banks or payment channels involved in your transaction; professional advisers; regulators or law-enforcement bodies where required; and service providers that operate the app or support a feature you use.',
          'The Buyer API uses Hostinger infrastructure, and enabled app push notifications use Expo. Account and service emails are sent through the email-delivery service selected by OG Exports; the current sender/provider can be requested from info@ogexports.co. If you request a support-message translation, the text needed for that translation may be processed by the translation service configured for the feature. Providers receive information only as needed to deliver their service and under applicable safeguards.',
        ],
      },
      {
        heading: '6. International processing',
        paragraphs: [
          'OG Exports operates from Pakistan and serves buyers in multiple countries. Your information may be accessed or processed in Pakistan and in other countries where an authorized service provider, bank, trade counterparty or regulator operates. Cross-border handling is subject to applicable law and safeguards appropriate to the information and service. Contact us at info@ogexports.co for a question about a particular transfer.',
        ],
      },
      {
        heading: '7. Retention',
        paragraphs: [
          'We keep information for as long as needed to provide the service, maintain the buyer and transaction record, meet applicable accounting, export, tax or other legal requirements, resolve disputes and protect our rights. When information is no longer needed, we will delete it or securely de-identify it where reasonably possible. A deletion request may not remove records that we must retain or need to preserve for a contract, legal obligation or dispute.',
        ],
      },
      {
        heading: '8. Your privacy choices and rights',
        paragraphs: [
          'Depending on your country and applicable law, you may be able to request access to, correction of or deletion of your personal information, object to or restrict certain processing, withdraw consent, or request a copy of information you provided. You can also change optional push-notification permissions in your device settings.',
          'To make a privacy request, email info@ogexports.co from your business account address and describe the request. We may ask for reasonable information to verify your identity and authority. We will respond under the time limits and exceptions required by applicable law.',
        ],
      },
      {
        heading: '9. Security',
        paragraphs: [
          'We use reasonable organizational and technical safeguards designed to protect account and trade information against unauthorized access, loss, misuse or alteration. No internet transmission or storage system can be guaranteed completely secure. Protect your sign-in credentials and contact us promptly if you suspect unauthorized account activity.',
        ],
      },
      {
        heading: '10. Adults only',
        paragraphs: [
          'The Buyer app is intended for adults aged 18 or older who can act for themselves or are authorized to represent a business. We do not knowingly invite children to create buyer accounts. If you believe a person under 18 has submitted personal information, contact info@ogexports.co.',
        ],
      },
      {
        heading: '11. Changes and contact',
        paragraphs: [
          'We may update this Policy when our services, providers or legal obligations change. We will publish the revised version in the app and update its date. A material change will be communicated through an appropriate account or app notice where required.',
          'Privacy contact: OG Exports (Private) Limited, Depalpur City, Punjab, Pakistan. Email: info@ogexports.co. Website: https://ogexports.co.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    summary: 'Buyer mobile app · Draft prepared December 17, 2026 · Effective when published.',
    sections: [
      {
        heading: '1. Agreement and scope',
        paragraphs: [
          'These Terms & Conditions (“Terms”) govern your access to and use of the OG Exports Buyer mobile application and its buyer-facing services. “OG Exports”, “we”, “us” and “our” mean OG Exports (Private) Limited, a company operating from Pakistan. By creating an account or using the app, you agree to these Terms.',
          'The app supports commercial product discovery, enquiries, quotation requests, orders and related trade communications. A quotation, purchase order, signed sales contract or other accepted transaction document may contain additional terms. For a particular transaction, the accepted written trade document controls where it conflicts with general app wording. Mandatory rights under applicable law are not waived.',
        ],
      },
      {
        heading: '2. Eligibility and authority',
        paragraphs: [
          'You must be at least 18 years old and legally capable of entering into the relevant transaction. If you use the app for a company, you confirm that you are authorized to represent that company and submit its information. The app is intended primarily for commercial buyers; consumer rights that cannot lawfully be excluded continue to apply.',
        ],
      },
      {
        heading: '3. Accounts and verification',
        paragraphs: [
          'Provide accurate, current and complete account and business information. Update it if it changes. We may request reasonable business or identity documents to verify an account, protect a transaction or meet legal requirements. Creating an account or submitting a document does not guarantee verification, a quotation, credit, product availability or acceptance of an order.',
          'Keep your password, verification codes and signed-in devices secure. You are responsible for activity performed through your account unless applicable law provides otherwise. Notify us promptly at info@ogexports.co if you believe someone has accessed your account without authorization.',
        ],
      },
      {
        heading: '4. Product information and availability',
        paragraphs: [
          'Product names, images, descriptions, origin details, grades, certificates, prices and availability are provided for trade evaluation and may change. Images are illustrative unless a specific image or sample is expressly made part of the accepted order. The final product specification, quality standard, packaging, quantity, origin and inspection requirements are those stated in the written quotation or accepted trade document.',
          'We make reasonable efforts to keep catalogue information current, but a product page or app status is not a binding offer to sell or a guarantee that a product is in stock or export-ready.',
        ],
      },
      {
        heading: '5. Enquiries, quotations and order acceptance',
        paragraphs: [
          'A product enquiry or request for quotation (“RFQ”) is a request for information or a proposed commercial offer; it is not an order acceptance. An RFQ should include accurate product, quantity, destination, delivery and contact details so that we can assess it.',
          'A quotation is valid only for the period and conditions stated in it. Unless the quotation says otherwise, it becomes binding only when OG Exports confirms acceptance in writing or the parties sign the applicable sales contract. We may decline or clarify an RFQ, amend an unaccepted quotation, or decline an order before written acceptance.',
          'Once an order is accepted, changes to quantity, specification, destination, delivery date or payment terms must be agreed in writing by the parties. The accepted order and its incorporated documents define the products and obligations for that transaction.',
        ],
      },
      {
        heading: '6. Prices, currency, taxes and payment',
        paragraphs: [
          'Prices, currency, minimum order quantities, freight, insurance, duties, taxes, inspection charges and other costs are specific to the quotation or accepted order. Do not rely on an old catalogue price or estimate for a new transaction.',
          'The app may let you select or record proposed payment terms, but the app does not take or settle payment. Pay only under the payment instructions and schedule confirmed in the accepted trade document. Verify any changed bank or payment instruction through a known OG Exports contact before sending funds. Each party is responsible for taxes, banking charges and duties assigned to it by the agreed terms and applicable law.',
        ],
      },
      {
        heading: '7. Delivery, shipping and trade terms',
        paragraphs: [
          'Destination, destination port, delivery date, Incoterm, transport method, insurance, shipment documents and the transfer of risk or title must be stated in the accepted trade document. No delivery date or shipment status shown in the app changes the agreed contract or guarantees customs clearance, carrier timing or arrival.',
          'Each party must perform the export, import, licensing, customs, inspection and documentation responsibilities assigned to it in the accepted order and under applicable law. Inform us promptly if a destination, permit or documentation requirement changes.',
        ],
      },
      {
        heading: '8. Buyer responsibilities and acceptable use',
        bullets: [
          'Use the app only for lawful trade and provide information and documents you are authorized to share.',
          'Check that product specifications, quantity, destination, port, delivery and payment terms are correct before accepting a quotation or order.',
          'Comply with applicable import, export, customs, sanctions, anti-bribery, product-safety and recordkeeping requirements.',
          'Do not impersonate another person, submit false records, misuse another account, interfere with app security, attempt unauthorized access, disrupt the service or upload unlawful, malicious or infringing material.',
        ],
      },
      {
        heading: '9. Communications and documents',
        paragraphs: [
          'We may use the contact details you provide to send account, verification, quotation, order, shipment, security and legally required communications. Keep your business email and phone number current. Electronic messages and app records support trade communication but do not replace a signed or otherwise formally accepted contract where one is required.',
          'You remain responsible for retaining copies of trade documents required for your business. Contact us if an important quotation, order or shipment record appears incorrect.',
        ],
      },
      {
        heading: '10. Intellectual property',
        paragraphs: [
          'The app, software, product catalogue, text, graphics, brand marks and other materials are owned by OG Exports or its licensors. We grant you a limited, revocable, non-exclusive right to use them to evaluate and conduct legitimate business with OG Exports. You may not copy, resell, modify or commercially exploit app materials except as permitted by law or with written permission.',
          'You keep rights in material you submit. You grant OG Exports permission to store, reproduce and use that material as reasonably necessary to provide the service, evaluate a transaction, maintain records and meet legal obligations.',
        ],
      },
      {
        heading: '11. Availability, suspension and termination',
        paragraphs: [
          'We may update, pause or restrict an app feature for maintenance, security, legal or operational reasons. We may suspend access where reasonably necessary to protect users, investigate suspected misuse or comply with law. Where permitted, we will provide an appropriate notice.',
          'You may stop using the app and request account closure by contacting info@ogexports.co. Closing an account does not cancel a confirmed order or remove records that must be kept for a contract, legal obligation, accounting or dispute.',
        ],
      },
      {
        heading: '12. Disclaimers and liability',
        paragraphs: [
          'The app is provided as a digital trade service. To the extent permitted by law, we do not guarantee uninterrupted availability, error-free catalogue information or a particular commercial result. Product warranties, remedies and quality commitments are those expressly stated in the accepted trade document and applicable law.',
          'Nothing in these Terms excludes or limits liability, a warranty or a right that applicable law does not allow a company to exclude or limit. To the extent permitted by law, neither party is liable under these app Terms for indirect or consequential loss that was not reasonably foreseeable; this does not change an express remedy or obligation in an accepted trade contract.',
        ],
      },
      {
        heading: '13. Events outside reasonable control',
        paragraphs: [
          'A party is not responsible for delay caused by events beyond its reasonable control, such as severe weather, port or carrier disruption, government action, conflict, public emergency, infrastructure failure or interruption of essential services. The affected party should notify the other party and take reasonable steps to limit the impact. The accepted order may set additional force-majeure procedures.',
        ],
      },
      {
        heading: '14. Governing law, disputes and updates',
        paragraphs: [
          'These Terms are governed by the laws of Pakistan, subject to mandatory laws and rights that apply to you. The parties should first try to resolve an app or trade dispute through good-faith discussions. Any unresolved dispute may be brought before a court or forum with jurisdiction under applicable law. The accepted trade contract may specify additional dispute procedures for that transaction.',
          'We may revise these Terms when our services or legal requirements change. The new version takes effect when published in the app or on the stated effective date. If a change materially affects an existing transaction, the accepted trade document and mandatory law continue to govern that transaction.',
        ],
      },
      {
        heading: '15. Contact',
        paragraphs: [
          'Questions about these Terms or a Buyer app transaction: OG Exports (Private) Limited, Depalpur City, Punjab, Pakistan. Email: info@ogexports.co. Website: https://ogexports.co.',
        ],
      },
    ],
  },
} as const satisfies Record<string, BuyerCompanyPage>;

export type BuyerCompanyPageKey = keyof typeof buyerCompanyPages;

export const buyerLegalReviewNotice =
  'This draft is for general information and is not legal advice. Qualified counsel should review it before publication. It does not waive rights that applicable law does not permit a company to exclude.';

export const buyerLegalLanguageNotice =
  'This legal content is published in English. Contact info@ogexports.co for a reviewed translation.';
