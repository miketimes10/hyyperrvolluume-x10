import React, { useState } from 'react';

const faqData = [
  {
    question: 'What types of breaks do you offer?',
    answer:
      'We offer both hand-curated repacks and live breaks of sealed product including booster boxes, hobby boxes, and more.',
  },
  {
    question: 'What is a repack?',
    answer:
      'A repack is a curated set of cards we build from our inventory. Instead of buying sealed product from a manufacturer, you\'re getting a randomized pack built by us — designed for better value, bigger hits, and more fun.',
  },
  {
    question: 'Are repacks built before they’re sold?',
    answer: 'Yes. All repacks are pre-built and sealed before being listed. They’re randomized and ready to rip live.',
  },
  {
    question: 'Can I rip it myself?',
    answer: 'No. All products are ripped live on stream. This keeps everything transparent and adds to the excitement.',
  },
  {
    question: 'When do breaks happen?',
    answer: 'Break schedules are posted weekly. Your order is added to the lineup as soon as it’s placed.',
  },
  {
    question: 'What if I miss the live break?',
    answer: 'You can rewatch the break on our saved streams. Your cards will still be sorted and shipped even if you can’t watch it live.',
  },
  {
    question: 'Can I get a refund?',
    answer: 'All sales are final once your break is complete. If something goes wrong like missing cards or shipping damage, contact us and we’ll make it right.',
  },
  {
    question: 'Who builds the repacks?',
    answer: "Our team builds every repack in-house with strict quality standards. Nothing is automated or outsourced.",
  },
  {
    question: 'What types of cards can I pull?',
    answer: 'Each repack tier includes a description of what you might find. You can pull anything from star rookies and numbered parallels to full-art Pokémon, vintage holos, sealed promos, and even graded slabs.',
  },
  {
    question: 'What if I miss the live stream?',
    answer: 'No worries. All streams are recorded and saved. If you miss it live, you can rewatch the break later and still receive your cards as usual.',
  },
  {
    question: 'When will I receive my cards?',
    answer: "Shipping typically happens within 1–3 business days after your break. You'll get a tracking number as soon as it's on the way. We make sure everything is packed safely and securely.",
  },
];

export default function FAQAccordion({ faqs = faqData }) {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (idx) => {
    setOpenIndex(idx === openIndex ? null : idx);
  };

  return (
    <ul className="divide-y divide-black">
      {faqs.map((faq, idx) => (
        <li key={faq.question} className="px-12">
          <button
            className="w-full flex items-center justify-between py-4 focus:outline-none"
            onClick={() => handleToggle(idx)}
            aria-expanded={openIndex === idx}
            aria-controls={`faq-content-${idx}`}
            style={{ WebkitTapHighlightColor: 'transparent' }}
          >
            <span className="text-black [leading-trim:both] [text-edge:cap] font-roboto text-[24px] font-semibold leading-[22px] tracking-[-0.24px] text-left">
              {faq.question}
            </span>
            <span
              className={`transition-transform duration-300 ${openIndex === idx ? 'rotate-90' : ''}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36" fill="none">
                <path d="M0 18C0 21.5601 1.05568 25.0402 3.03355 28.0003C5.01141 30.9603 7.82263 33.2674 11.1117 34.6298C14.4008 35.9922 18.02 36.3487 21.5116 35.6541C25.0033 34.9596 28.2106 33.2453 30.7279 30.7279C33.2453 28.2106 34.9596 25.0033 35.6541 21.5116C36.3487 18.02 35.9922 14.4008 34.6298 11.1117C33.2674 7.82263 30.9603 5.01141 28.0003 3.03355C25.0402 1.05568 21.5601 0 18 0C13.2261 0 8.64773 1.89642 5.27208 5.27208C1.89642 8.64773 0 13.2261 0 18ZM7.71428 16.7143L23.3357 16.7143L16.1614 9.50528L18 7.71428L28.2857 18L18 28.2857L16.1614 26.451L23.3357 19.2857L7.71428 19.2857V16.7143Z" fill="#FFD700"/>
                <path d="M7.71428 16.7143L23.3357 16.7143L16.1614 9.50528L18 7.71428L28.2857 18L18 28.2857L16.1614 26.451L23.3357 19.2857L7.71428 19.2857V16.7143Z" fill="black"/>
              </svg>
            </span>
          </button>
          <div
            id={`faq-content-${idx}`}
            className="overflow-hidden transition-all duration-300"
            style={{
              maxHeight: openIndex === idx ? '200px' : '0',
              opacity: openIndex === idx ? 1 : 0,
              marginBottom: openIndex === idx ? '1.5rem' : '0',
            }}
            aria-hidden={openIndex !== idx}
          >
            {faq.answer && (
              <div className="text-black font-roboto text-[18px] font-normal leading-[24px] mt-2">
                {faq.answer}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
} 