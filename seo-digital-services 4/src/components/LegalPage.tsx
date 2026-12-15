import React from 'react';
import { BUSINESS } from '../data/business';

interface LegalPageProps {
  kind: 'privacy' | 'terms';
}

const UPDATED = 'December 15, 2026';

const PRIVACY: { h: string; p: string[] }[] = [
  {
    h: 'What we collect',
    p: [
      'When you send the Reach Out form, we receive the name, email, phone number, website and message you enter. When you call us, we see the number you call from.',
      'If you accept analytics cookies, we collect anonymous information about how the site is used, such as pages viewed and buttons clicked. We do not collect this until you accept.',
    ],
  },
  {
    h: 'How we use it',
    p: [
      'We use your details only to answer your enquiry, prepare a free audit you asked for, and work with you if you become a client. We do not sell your information or add you to mailing lists you did not ask for.',
    ],
  },
  {
    h: 'Who handles it for us',
    p: [
      'Form messages are delivered by Formspree. The site is hosted by Vercel. If analytics is turned on and you accept it, Google Analytics processes usage data. Each provider handles data under its own privacy policy.',
    ],
  },
  {
    h: 'Your choices',
    p: [
      'You can decline analytics cookies in the banner, or clear them in your browser at any time. To see, correct or delete the details you sent us, call us and we will take care of it.',
      'California residents have rights under the CCPA, including the right to know what we hold and to ask us to delete it. We will not treat you differently for using them.',
    ],
  },
  {
    h: 'Contact',
    p: [`Questions about this policy: call ${BUSINESS.telephoneDisplay}. PGBlueprint, ${BUSINESS.locality}, ${BUSINESS.region}.`],
  },
];

const TERMS: { h: string; p: string[] }[] = [
  {
    h: 'About these terms',
    p: [
      'These terms cover your use of pgblueprint.com. Client work is governed by the written agreement we sign with each client, which takes priority over anything on this site.',
    ],
  },
  {
    h: 'Information on this site',
    p: [
      'We keep the content accurate and up to date, but it is general information, not a promise of specific results. Search rankings depend on Google and other platforms we do not control, so we do not guarantee any particular ranking or number of leads.',
      'Prices shown on the site can change. The price in your signed agreement is the one that applies.',
    ],
  },
  {
    h: 'Using the site',
    p: [
      'Please do not misuse the site, try to break it, or send spam through the contact form. The text, design and graphics belong to PGBlueprint unless noted otherwise.',
    ],
  },
  {
    h: 'Links to other sites',
    p: ['Links to tools and other websites are for convenience. We are not responsible for their content or practices.'],
  },
  {
    h: 'Law and contact',
    p: [
      `These terms are governed by the laws of California. Questions: call ${BUSINESS.telephoneDisplay}. PGBlueprint, ${BUSINESS.locality}, ${BUSINESS.region}.`,
    ],
  },
];

export const LegalPage: React.FC<LegalPageProps> = ({ kind }) => {
  const sections = kind === 'privacy' ? PRIVACY : TERMS;
  const title = kind === 'privacy' ? 'Privacy Policy' : 'Terms of Service';
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <h1 className="text-3xl sm:text-4xl font-black text-stone-900">{title}</h1>
      <p className="text-sm text-stone-500 mt-2">Last updated {UPDATED}</p>
      <div className="mt-8 space-y-8">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-lg font-black text-stone-900 mb-2">{s.h}</h2>
            {s.p.map((t) => (
              <p key={t} className="text-sm text-stone-700 leading-relaxed mb-3">
                {t}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
};
