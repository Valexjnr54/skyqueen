import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const sections = [
  {
    num: '1', title: 'INTRODUCTION',
    content: `This Terms of Service Agreement ("Agreement") governs your access to and use of the SkyQueens Events & Tickets platform ("SkyQueens," "Company," "we," "our," or "us"), including our website, mobile applications, and related services (collectively, the "Platform").

By accessing, browsing, or using the Platform, you ("User," "you," or "your") acknowledge that you have read, understood, and agree to be legally bound by the terms and conditions set forth herein. If you do not agree to these Terms, you must immediately discontinue use of the Platform.`,
  },
  {
    num: '2', title: 'USE OF PLATFORM',
    content: 'SkyQueens provides a digital platform that enables users to discover, browse, and purchase tickets for various events, including but not limited to concerts, festivals, sports events, parties, and live performances.\n\nBy using the Platform, you represent and warrant that:',
    bullets: [
      'You are at least 18 years of age, or you are using the Platform under the supervision of a parent or legal guardian.',
      'All information you provide is true, accurate, current, and complete.',
      'You will use the Platform strictly for lawful purposes and in accordance with this Agreement.',
    ],
    after: 'SkyQueens reserves the right to restrict, suspend, or terminate access to any user found to be in violation of these terms.',
  },
  {
    num: '3', title: 'TICKET PURCHASES',
    content: 'All ticket purchases made through SkyQueens are:',
    bullets: ['Subject to availability and confirmation', 'Issued electronically in the form of a digital ticket (QR code or equivalent)'],
    after: 'SkyQueens acts as a facilitator and marketplace for event ticket sales, unless explicitly stated as the event organizer. The responsibility for event execution, including venue, schedule, and content, lies solely with the event organizer or promoter.\n\nUsers are responsible for reviewing event details carefully before purchase and ensuring correct selection of ticket type, quantity, and event date. Once a ticket is successfully purchased, it is deemed confirmed and valid, subject to these Terms.',
  },
  {
    num: '4', title: 'PAYMENTS',
    content: 'Payments on the Platform may be made through:',
    bullets: ['Debit/Credit Cards (Visa, Mastercard, etc.)', 'Digital payment solutions', 'Cryptocurrency (via approved third-party providers)'],
    after: 'All payments are processed through secure third-party payment gateways. SkyQueens does not store sensitive financial information and shall not be held liable for payment processing errors, delays caused by financial institutions, or currency conversion discrepancies. Users are responsible for any applicable taxes and transaction or processing fees.',
  },
  {
    num: '5', title: 'PROHIBITED ACTIVITIES',
    content: 'Users agree not to engage in any of the following activities:',
    bullets: [
      'Unauthorized resale of tickets, particularly at inflated or unlawful prices',
      'Duplication, alteration, or tampering of digital tickets',
      'Use of bots, scripts, or automated systems to manipulate ticket purchases',
      'Fraudulent transactions or chargeback abuse',
      'Unauthorized access to the Platform\'s systems or data',
    ],
    after: 'SkyQueens reserves the right to cancel affected tickets, suspend or terminate user accounts, and pursue legal action where necessary. No refunds shall be issued in cases involving violation of this section.',
  },
  {
    num: '6', title: 'EVENT CHANGES, CANCELLATIONS & LIABILITY',
    content: 'Events listed on SkyQueens are organized by third parties. Event details (date, time, venue, lineup) may be subject to change, and events may be postponed or cancelled due to unforeseen circumstances.\n\nSkyQueens shall not be held liable for changes made by event organizers, cancellation or postponement of events, or any indirect or consequential losses, including travel, accommodation, or personal expenses.\n\nUsers are encouraged to verify event details through official event communications.',
  },
  {
    num: '7', title: 'REFUND POLICY OVERVIEW',
    content: 'All ticket purchases are final and non-refundable, except in limited circumstances explicitly outlined in this policy.\n\nBy completing a purchase, you acknowledge and agree to this refund policy.',
    highlight: true,
  },
  {
    num: '8', title: 'ELIGIBLE REFUND CASES',
    content: 'Refunds may only be granted under the following conditions:',
    bullets: [
      'The event is officially cancelled and will not be rescheduled',
      'A duplicate payment or billing error has occurred',
      'The event is declared invalid or non-operational by the organizer',
    ],
    after: 'Refund eligibility is subject to verification and approval by SkyQueens.',
  },
  {
    num: '9', title: 'NON-REFUNDABLE CASES',
    content: 'Refunds shall NOT be provided under the following circumstances:',
    bullets: [
      'Change of personal plans or inability to attend',
      'Late arrival or failure to attend the event',
      'Dissatisfaction with event quality, performance, or experience',
      'Failure to receive tickets due to incorrect information provided by the user',
      'Event postponement or rescheduling (unless otherwise stated)',
    ],
  },
  {
    num: '10', title: 'REFUND PROCESSING',
    content: 'Where a refund is approved:',
    bullets: [
      'Refunds shall be processed via the original payment method',
      'Processing timelines may range from 5 to 15 business days, depending on the payment provider',
    ],
    after: 'SkyQueens shall not be responsible for delays caused by banks or payment processors, or additional charges imposed by third-party financial institutions.',
  },
  {
    num: '11', title: 'TICKET TRANSFER & RESALE',
    content: 'Ticket transfers may be permitted only where explicitly allowed by the event organizer. Unauthorized resale or transfer of tickets is strictly prohibited.\n\nSkyQueens shall not be responsible for transactions conducted outside the Platform or invalid/duplicated tickets acquired through third parties.',
  },
  {
    num: '12', title: 'FRAUD & CHARGEBACK POLICY',
    content: 'SkyQueens maintains a strict anti-fraud policy. In cases of fraudulent activity or unauthorized disputes or chargebacks after ticket delivery, the Company reserves the right to permanently suspend the user account, cancel associated tickets, and initiate legal action where necessary.',
    highlight: true,
  },
  {
    num: '13', title: 'LIMITATION OF LIABILITY',
    content: 'To the fullest extent permitted by law, SkyQueens shall not be liable for any direct, indirect, incidental, or consequential damages, loss of data, revenue, or business opportunities, or service interruptions beyond its control.\n\nUse of the Platform is at the User\'s sole risk.',
  },
  {
    num: '14', title: 'GOVERNING LAW',
    content: 'This Agreement shall be governed and interpreted in accordance with applicable international commercial laws and relevant local laws in the jurisdiction of operation. Any disputes arising from this Agreement shall be subject to the exclusive jurisdiction of the appropriate courts.',
  },
  {
    num: '15', title: 'CONTACT INFORMATION',
    content: 'For inquiries, complaints, or refund requests, please contact:',
    bullets: ['Email: support@skyqueensevents.com', 'Website: skyqueensevents.com'],
    after: 'No Chargeback Abuse Clause: By purchasing tickets through SkyQueens Events & Tickets, you agree not to initiate fraudulent chargebacks after successful ticket delivery. Any such action will be treated as fraud and may result in account suspension and legal enforcement.',
    highlight: true,
  },
];

export default function TermsOfService() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-main border-b border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary text-sm mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </Link>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">Terms of Service & Refund Policy</h1>
            </div>
            <p className="text-muted-foreground">SkyQueens Events & Tickets — Last updated: 2025</p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          {sections.map((section, i) => (
            <motion.div
              key={section.num}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className={`rounded-xl border p-6 ${section.highlight ? 'border-primary/30 bg-primary/5' : 'border-border/50 bg-card'}`}
            >
              <h2 className="text-lg font-bold text-foreground mb-3 font-heading">
                {section.num}. {section.title}
              </h2>
              {section.content && (
                <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line mb-3">
                  {section.content}
                </p>
              )}
              {section.bullets && (
                <ul className="space-y-1.5 mb-3 ml-4">
                  {section.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {section.after && (
                <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                  {section.after}
                </p>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-muted-foreground border-t border-border/50 pt-8">
          © {new Date().getFullYear()} SkyQueens Events & Tickets. All rights reserved.
        </div>
      </div>
    </div>
  );
}