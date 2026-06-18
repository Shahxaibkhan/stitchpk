import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms & Conditions — Stitch PK',
  description:
    'Full terms and conditions governing all orders placed with Stitch PK. Read before placing an order.',
  robots: { index: true, follow: true },
};

function Section({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <div className="flex items-baseline gap-3 mb-4 pb-3 border-b border-[#D4CCC0]">
        <span className="text-[#B85C38] font-medium text-sm">{number}.</span>
        <h2
          className="text-[#2C1A0E]"
          style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: '1.5rem', letterSpacing: '0.05em' }}
        >
          {title}
        </h2>
      </div>
      <div className="space-y-5">{children}</div>
    </div>
  );
}

function Sub({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[#2C1A0E] font-semibold text-sm mb-2">{title}</h3>
      <div className="text-[#6B6560] text-sm leading-relaxed space-y-2">{children}</div>
    </div>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-[#6B6560] text-sm leading-relaxed">{children}</p>;
}

function Ul({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5 ml-1">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-sm text-[#6B6560]">
          <span className="text-[#B85C38] mt-1 flex-shrink-0 text-xs">•</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function TermsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16" style={{ backgroundColor: '#2C1A0E' }}>
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-[#B85C38] text-xs tracking-[0.3em] uppercase mb-4">Legal</p>
          <h1
            className="text-white leading-tight mb-4"
            style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '0.02em' }}
          >
            Terms & Conditions
          </h1>
          <p className="text-[#8C6E58] text-sm">
            Stitch PK — Private Label Apparel Manufacturing<br />
            Effective Date: January 2025 &nbsp;|&nbsp; Version 1.0
          </p>
        </div>
      </section>

      {/* Important notice */}
      <div style={{ backgroundColor: '#2C1A0E' }}>
        <div className="max-w-4xl mx-auto px-6 pb-12">
          <div className="border border-[#B85C38]/40 bg-[#B85C38]/10 p-5">
            <p className="text-[#B85C38] text-xs font-semibold tracking-widest uppercase mb-2">Important — Please Read Carefully</p>
            <p className="text-[#C4A882] text-sm leading-relaxed">
              By placing an order with Stitch PK, requesting a quote, or confirming a proforma invoice, you agree to be bound by these Terms and Conditions in full. These terms govern all transactions between Stitch PK (the &apos;Supplier&apos;) and the client (the &apos;Client&apos;). If you do not agree to these terms, do not proceed with an order.
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="py-16 bg-[#F7F5F0]">
        <div className="max-w-4xl mx-auto px-6">

          <Section number="1" title="Definitions">
            <P>In these Terms and Conditions, the following definitions apply:</P>
            <Ul items={[
              '"Supplier" means Stitch PK, a private label apparel manufacturing and export business based in Lahore, Pakistan, operating under stitch-pk.com.',
              '"Client" means any individual, business, brand, or entity that places an order with or enters into an agreement with Stitch PK.',
              '"Order" means a confirmed purchase of goods and/or services as specified in a Proforma Invoice accepted by the Client.',
              '"Goods" means the apparel, garments, packaging, and related products manufactured or sourced by the Supplier for the Client.',
              '"Sample" means a pre-production physical prototype produced for Client approval prior to bulk manufacturing.',
              '"FOB" (Free On Board) means the delivery point at which risk and responsibility for the Goods transfers from Supplier to Client — specifically, when Goods are loaded onto the carrier at Karachi port or airport.',
              '"MOQ" means Minimum Order Quantity — the minimum number of units required per style per color for production.',
              '"Proforma Invoice" means the formal written quote issued by the Supplier detailing order specifications, pricing, payment terms, and timeline.',
            ]} />
          </Section>

          <Section number="2" title="Orders & Acceptance">
            <Sub title="2.1 How Orders Are Placed">
              <P>All orders begin with the Client submitting a quote request via the Stitch PK website, email, or WhatsApp. The Supplier will issue a Proforma Invoice outlining all order specifications, pricing, timeline, and payment terms. An order is only confirmed when the Client provides written acceptance of the Proforma Invoice AND pays the required deposit as specified in Section 4.</P>
            </Sub>
            <Sub title="2.2 Minimum Order Quantity">
              <P>The current MOQ is 50 units per style per color. Orders below this quantity will not be accepted. Each color variant of a style counts as a separate order run for MOQ purposes. The Supplier reserves the right to revise MOQ requirements with reasonable notice.</P>
            </Sub>
            <Sub title="2.3 Order Specifications">
              <P>The Client is responsible for providing complete and accurate order specifications including fabric type and GSM, colors (Pantone references where applicable), sizing and size ratios, design files and artwork in required formats, label and branding requirements, and packaging preferences. The Supplier is not liable for errors or delays resulting from incomplete, inaccurate, or late specifications provided by the Client.</P>
            </Sub>
            <Sub title="2.4 Order Amendments">
              <P>Order amendments (changes to specifications, quantities, or colors) may be requested before production begins. The Supplier will assess feasibility and any cost implications. Amendments requested after production has commenced may incur additional charges or may not be possible.</P>
            </Sub>
          </Section>

          <Section number="3" title="Sampling">
            <Sub title="3.1 Pre-Production Sample">
              <P>The Supplier will produce a physical pre-production sample before commencing any bulk order. The Client must approve the sample in writing before bulk production begins. No bulk production will commence without written sample approval from the Client.</P>
            </Sub>
            <Sub title="3.2 Sample Costs">
              <P>Sample costs vary by complexity and are quoted upfront in the Proforma Invoice. Sample costs are fully credited toward the Client&apos;s bulk order upon order confirmation and deposit payment. Sample costs are non-refundable if the Client does not proceed with a bulk order after sample approval.</P>
            </Sub>
            <Sub title="3.3 Sample Revisions">
              <P>Sample revisions are included as specified in the relevant pricing tier (one revision for Starter, two for Growth, unlimited for Scale). Additional revision rounds beyond the included number will be charged at a flat fee quoted at the time of request.</P>
            </Sub>
            <Sub title="3.4 Sample Approval">
              <P>The Client has 7 calendar days from sample delivery to provide written approval or revision requests. Failure to respond within 7 days will be treated as approval and bulk production may commence. The Supplier is not liable for production delays caused by delayed sample feedback.</P>
            </Sub>
          </Section>

          <Section number="4" title="Payment Terms">
            <Sub title="4.1 Payment Structure">
              <P>All orders operate on a milestone payment structure to protect both parties:</P>
              <Ul items={[
                '50% non-refundable deposit is required to confirm the order and commence sampling/production.',
                'Remaining 50% balance is due after the Client approves the pre-shipment QC report and before goods are released for shipment.',
              ]} />
              <P>Goods will not be shipped until full payment has been received and cleared. The Supplier reserves the right to hold goods until outstanding balances are settled.</P>
            </Sub>
            <Sub title="4.2 Accepted Payment Methods">
              <P>The Supplier accepts payment via the following methods:</P>
              <Ul items={[
                'Wise (TransferWise) — preferred method for international transfers',
                'SWIFT wire transfer — recommended for orders above $1,000 USD',
                'PayPal — accepted with a 5% surcharge to cover processing fees',
                'Payoneer — accepted for clients with existing Payoneer accounts',
              ]} />
              <P>All prices are quoted and payable in United States Dollars (USD) unless otherwise agreed in writing. The Client is responsible for any bank transfer fees on their end.</P>
            </Sub>
            <Sub title="4.3 Non-Refundable Deposit">
              <P>The 50% deposit is strictly non-refundable once production has commenced. This covers material procurement, factory setup costs, and sampling expenses already incurred on behalf of the Client. In the event the Client cancels after deposit payment but before production begins, a partial refund may be negotiated at the Supplier&apos;s discretion.</P>
            </Sub>
            <Sub title="4.4 Late Payment">
              <P>If the Client fails to pay the remaining balance within 14 calendar days of QC approval notification, the Supplier reserves the right to: charge a late payment fee of 2% of the outstanding balance per week; resell the goods to recover costs incurred; retain the deposit paid; and pursue recovery of outstanding amounts through appropriate legal channels.</P>
            </Sub>
            <Sub title="4.5 Currency & Exchange Rates">
              <P>All invoices are in USD. The Supplier is not liable for exchange rate fluctuations between the date of invoice and the date of payment. The Client bears all foreign exchange risk and any bank charges associated with international transfers.</P>
            </Sub>
          </Section>

          <Section number="5" title="Pricing & FOB Terms">
            <Sub title="5.1 Pricing">
              <P>All product prices quoted are FOB Karachi (Free On Board Karachi port or airport). FOB pricing covers manufacturing, quality inspection, custom labeling and branding, export packaging, and export documentation from Pakistan. FOB pricing does not include international freight charges, import duties and taxes in the destination country, customs clearance fees, or delivery from destination port to the Client&apos;s warehouse.</P>
            </Sub>
            <Sub title="5.2 Shipping & Freight">
              <P>Shipping costs are quoted separately based on the Client&apos;s destination, shipment weight, and preferred shipping method (air or sea freight). The Supplier will coordinate with trusted freight forwarders and provide freight quotes prior to shipment. The Client assumes full responsibility for all freight costs, import duties, and customs clearance in their country from the FOB point onward.</P>
            </Sub>
            <Sub title="5.3 Price Validity">
              <P>Quoted prices are valid for 30 days from the date of the Proforma Invoice. The Supplier reserves the right to revise pricing for orders confirmed after this period, particularly in response to changes in raw material costs, labor costs, or currency fluctuations.</P>
            </Sub>
          </Section>

          <Section number="6" title="Production & Lead Times">
            <Sub title="6.1 Production Timeline">
              <P>Standard lead times from sample approval to goods ready for shipment are 18–25 business days for orders under 500 units and 25–35 business days for orders above 500 units. First-time orders may require additional time for specification setup. These timelines are estimates and not guaranteed delivery dates.</P>
            </Sub>
            <Sub title="6.2 Timeline Commencement">
              <P>Production timelines begin only after: the Proforma Invoice has been accepted by the Client; the deposit payment has been received and cleared; written sample approval has been received from the Client; and all required design files, artwork, and specifications have been received in full.</P>
            </Sub>
            <Sub title="6.3 Delays">
              <P>The Supplier will notify the Client promptly of any anticipated delays. Delays caused by the following are outside the Supplier&apos;s control and do not constitute breach of contract: Client&apos;s delayed provision of specifications, artwork, or approvals; force majeure events including natural disasters, strikes, or government actions; shipping and logistics delays beyond the FOB point; or customs delays in the destination country.</P>
            </Sub>
          </Section>

          <Section number="7" title="Quality Control">
            <Sub title="7.1 QC Process">
              <P>The Supplier conducts a full pre-shipment quality inspection on every order. This includes measurement checks against approved specifications, stitching and construction inspection, color accuracy verification against approved sample, label and branding verification, and packaging inspection. A QC report with photographs and/or video is provided to the Client before final payment is requested.</P>
            </Sub>
            <Sub title="7.2 AQL Standard">
              <P>Quality inspections are conducted to AQL (Acceptable Quality Level) 2.5 standard for major defects and AQL 4.0 for minor defects. This is the internationally recognised standard for garment manufacturing quality control.</P>
            </Sub>
            <Sub title="7.3 Client Inspection & Approval">
              <P>The Client is required to review and approve the QC report within 5 business days of receipt. Approval triggers the final payment request. If the Client identifies issues in the QC report, the Supplier will assess and either rectify before shipment or negotiate an appropriate resolution. Failure to respond within 5 business days will be treated as QC approval.</P>
            </Sub>
            <Sub title="7.4 Post-Delivery Claims">
              <P>Any quality claim must be submitted in writing within 14 calendar days of the Client receiving the goods, accompanied by photographic evidence. Claims submitted after this period will not be accepted. Accepted claims will be resolved through one of the following at the Supplier&apos;s discretion: replacement production of defective units at cost price; partial credit toward the Client&apos;s next order; or partial refund proportional to the percentage of defective units.</P>
            </Sub>
          </Section>

          <Section number="8" title="Intellectual Property">
            <Sub title="8.1 Client-Owned IP">
              <P>All logos, brand names, artwork, designs, and trademarks provided by the Client remain the exclusive property of the Client. The Supplier will not use, reproduce, or share Client brand assets for any purpose other than fulfilling the Client&apos;s order.</P>
            </Sub>
            <Sub title="8.2 Supplier IP">
              <P>All production processes, supplier relationships, operational methods, and pricing structures remain the exclusive intellectual property of Stitch PK. The Client agrees not to use information obtained through their relationship with Stitch PK to directly approach or engage the Supplier&apos;s manufacturing partners.</P>
            </Sub>
            <Sub title="8.3 Client Responsibility for IP">
              <P>The Client warrants that all designs, logos, and artwork submitted for production do not infringe the intellectual property rights of any third party. The Client assumes full legal liability for any IP infringement arising from Client-provided designs. The Supplier is not liable for any third-party IP claims resulting from manufacturing Client-provided designs.</P>
            </Sub>
          </Section>

          <Section number="9" title="Confidentiality">
            <P>Both parties agree to keep confidential all proprietary information shared during the course of their business relationship, including but not limited to pricing structures, supplier identities, production processes, client lists, and business strategies. This confidentiality obligation survives termination of the business relationship for a period of 2 years.</P>
          </Section>

          <Section number="10" title="Cancellation Policy">
            <Sub title="10.1 Cancellation Before Production">
              <P>If the Client cancels an order after deposit payment but before production commences, the Supplier will assess costs already incurred (sampling, materials ordered) and provide a partial refund of the deposit minus these costs, at the Supplier&apos;s discretion.</P>
            </Sub>
            <Sub title="10.2 Cancellation After Production Commences">
              <P>If the Client cancels an order after production has commenced, the 50% deposit is fully forfeited. If production is complete or near-complete, the Client remains liable for the full order value. The Supplier retains the right to resell the goods to recover costs.</P>
            </Sub>
            <Sub title="10.3 Supplier Right to Cancel">
              <P>The Supplier reserves the right to cancel an order and refund the deposit in full if: material unavailability makes the order impossible to fulfill as specified; circumstances arise that make fulfillment impossible or impractical; or the Client has provided fraudulent or materially misleading information.</P>
            </Sub>
          </Section>

          <Section number="11" title="Limitation of Liability">
            <P>To the maximum extent permitted by applicable law, the Supplier&apos;s total liability to the Client for any claim arising from or related to an order shall not exceed the total amount paid by the Client for that specific order. The Supplier is not liable for any indirect, consequential, special, or punitive damages, including but not limited to lost profits, lost sales, or business interruption, even if the Supplier has been advised of the possibility of such damages.</P>
          </Section>

          <Section number="12" title="Governing Law & Disputes">
            <P>These Terms and Conditions are governed by the laws of Pakistan. In the event of a dispute, both parties agree to first attempt resolution through good faith negotiation. If negotiation fails, disputes will be referred to mediation before any legal proceedings are initiated. The Supplier&apos;s registered place of business is Lahore, Pakistan.</P>
          </Section>

          <Section number="13" title="Amendments to These Terms">
            <P>Stitch PK reserves the right to update or amend these Terms and Conditions at any time. Updated terms will be published on stitch-pk.com with a revised effective date. Continued use of Stitch PK&apos;s services after any amendment constitutes acceptance of the revised terms. For orders already in progress, the terms in effect at the time of order confirmation apply.</P>
          </Section>

          <Section number="14" title="Entire Agreement">
            <P>These Terms and Conditions, together with the Proforma Invoice accepted by the Client, constitute the entire agreement between the parties with respect to the subject matter hereof and supersede all prior discussions, representations, and agreements. No variation of these terms is effective unless agreed in writing by both parties.</P>
          </Section>

          {/* Questions box */}
          <div className="border border-[#B85C38]/30 bg-white p-6 mb-12">
            <p className="text-[#B85C38] text-xs font-semibold tracking-widest uppercase mb-2">Questions About These Terms?</p>
            <p className="text-[#6B6560] text-sm leading-relaxed">
              Contact us at{' '}
              <a href="mailto:hello@stitch-pk.com" className="text-[#B85C38] hover:underline">hello@stitch-pk.com</a>
              {' '}or via{' '}
              <a href="https://wa.me/923434994409" target="_blank" rel="noopener noreferrer" className="text-[#B85C38] hover:underline">WhatsApp</a>
              {' '}before placing your order. We are happy to clarify any aspect of these terms. Our goal is a transparent, fair, and professional relationship with every client we work with.
            </p>
          </div>

          {/* Acknowledgement */}
          <div className="border-t-2 border-[#B85C38] pt-8">
            <h2
              className="text-[#2C1A0E] mb-3"
              style={{ fontFamily: 'var(--font-bebas, "Bebas Neue", sans-serif)', fontSize: '1.5rem', letterSpacing: '0.05em' }}
            >
              Acknowledgement & Acceptance
            </h2>
            <p className="text-[#6B6560] text-sm leading-relaxed mb-8">
              By confirming an order and making a deposit payment, the Client acknowledges that they have read, understood, and agree to be bound by these Terms and Conditions in full.
            </p>
            <div className="text-center">
              <Link
                href="/contact"
                className="inline-block bg-[#B85C38] text-white px-8 py-3 text-sm tracking-wide hover:bg-[#963f22] transition-colors"
              >
                Ready to place an order? Get a quote →
              </Link>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
