import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus } from 'lucide-react';
import './Faqs.css';

const FAQ_CATEGORIES = [
  'All',
  'Orders & Payment',
  'Delivery',
  'Returns & Exchanges',
  'Product & Body Glue Care',
];

const FAQ_ITEMS = [
  {
    id: 'place-order',
    category: 'Orders & Payment',
    question: 'How do I place an order on Joy Africana Luxury?',
    answer:
      'Browse our collections, select your preferred color or size where applicable, and add your pieces to your Shopping Bag. When you are ready, proceed to Checkout, enter your contact and doorstep delivery details, and complete payment through our secure online payment gateway.',
  },
  {
    id: 'payment-methods',
    category: 'Orders & Payment',
    question: 'What payment methods do you accept?',
    answer:
      'All orders are paid securely online through our payment gateway. We do not offer pay-on-delivery or coupon codes at this time.',
  },
  {
    id: 'track-order',
    category: 'Orders & Payment',
    question: 'Where can I view my order details?',
    answer:
      'You can view your complete order history and itemized receipts anytime on the Orders page (/orders) or via the Order Confirmation link.',
  },
  {
    id: 'delivery-timeline',
    category: 'Delivery',
    question: 'How long does delivery take?',
    answer:
      'Within Nigeria: Abuja orders arrive within 24 hours, and other Nigerian states take 3–5 working days. International deliveries take 5–12 working days.',
  },
  {
    id: 'delivery-coverage',
    category: 'Delivery',
    question: 'What are my delivery and pickup options?',
    answer:
      'You can choose Doorstep Delivery (₦2,500 for Lugbe and ₦4,000 for other areas within Abuja) or Pick Up at the Store (Free) at Mercigold Plaza, opposite Jedo Housing Estate, Lugbe, Airport Road, Abuja, Nigeria.',
  },
  {
    id: 'return-window',
    category: 'Returns & Exchanges',
    question: 'What is your return and exchange eligibility window?',
    answer:
      'Customers within Nigeria must submit a return or exchange request within 24 hours of receiving their order if the wrong size was supplied, the product is defective or arrived damaged, or an incorrect item was supplied.',
  },
  {
    id: 'hygiene-exclusions',
    category: 'Returns & Exchanges',
    question: 'Are there items that cannot be returned or exchanged?',
    answer:
      'Yes. For strict hygiene and safety reasons, earrings and opened Body Glue products are final sale and cannot be returned or exchanged.',
  },
  {
    id: 'body-glue-apply',
    category: 'Product & Body Glue Care',
    question: 'How do I apply and remove the waterproof Body Glue?',
    answer:
      'Apply a thin, even layer to clean, dry skin, wait 5–10 seconds for it to become tacky, and press your garment gently into place. To remove, simply wash with warm water or a mild cleanser—it leaves no residue on skin or fabrics.',
  },
  {
    id: 'body-glue-skin',
    category: 'Product & Body Glue Care',
    question: 'Is the Body Glue safe for sensitive skin?',
    answer:
      'Yes. Our Body Glue formulas are latex-free and gentle on skin. For extra-delicate skin, we recommend our Gentle Sensitive-Skin Fashion Adhesive and performing a quick patch test before extended wear.',
  },
  {
    id: 'sizing-guidance',
    category: 'Product & Body Glue Care',
    question: 'How do your clothes and shoes fit?',
    answer:
      'Our ready-to-wear pieces (XS–XL) and footwear (37–41) follow true-to-size feminine tailoring. Each Product Detail page includes a Size Guide modal with exact measurements, or you can message our WhatsApp concierge for personalized sizing advice.',
  },
  {
    id: 'jewelry-care',
    category: 'Product & Body Glue Care',
    question: 'How should I care for my Joy Africana Luxury jewelry?',
    answer:
      'Avoid direct contact with perfumes, lotions, and water. Wipe pieces gently with a soft dry cloth after wear and store them individually in your keepsake pouch.',
  },
];

function Faqs() {
  const [activeTab, setActiveTab] = useState('All');
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const visibleFaqs =
    activeTab === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeTab);

  return (
    <main className="faqs-page">
      <header className="faqs-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>FAQs</span>
          </nav>
          <h1 className="faqs-title">Frequently Asked Questions</h1>
        </div>
      </header>

      {/* Flush-Underline Category Tabs */}
      <div className="faqs-tabs-bar">
        <div className="container faqs-tabs-scroll" role="tablist">
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeTab === cat}
              className={`faqs-tab ${activeTab === cat ? 'is-active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Minimalist Accordion List */}
      <section className="container faqs-body">
        <div className="faqs-list">
          {visibleFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span className="faq-question">{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    {isOpen ? (
                      <Minus size={16} strokeWidth={1.5} />
                    ) : (
                      <Plus size={16} strokeWidth={1.5} />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Concierge Prompt */}
        <div className="faqs-concierge-box">
          <h2>Still have a question?</h2>
          <p>
            Our client concierge is happy to help with sizing, orders, or
            styling recommendations.
          </p>
          <div className="faqs-concierge-actions">
            <Link to="/contact" className="btn btn-primary">
              Contact Us
            </Link>
            <a
              href="https://wa.me/2348119038735"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Faqs;
