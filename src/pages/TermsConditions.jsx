import PolicyLayout from '../components/PolicyLayout';

function TermsConditions() {
  return (
    <PolicyLayout title="Terms & Conditions">
      <section className="policy-section">
        <h2>4.1 Introduction</h2>
        <p>
          Welcome to Joy Africana Luxury. By accessing or purchasing from our
          website, you agree to be bound by these Terms &amp; Conditions,
          together with our Shipping &amp; Delivery Policy, Returns &amp;
          Exchanges Policy, and Privacy Policy.
        </p>
      </section>

      <section className="policy-section">
        <h2>4.2 About Our Business</h2>
        <div className="policy-callout">
          <p>
            <strong>Business Name:</strong> Joy Africana Luxury
          </p>
          <p>
            <strong>Business Address:</strong> Mercigold Plaza, opposite Jedo
            Housing Estate, Lugbe, Airport Road, Abuja, Nigeria
          </p>
          <p>
            <strong>Contact:</strong> @joyafricanaluxury
          </p>
          <p>
            <strong>WhatsApp:</strong> +234 811 903 8735
          </p>
        </div>
      </section>

      <section className="policy-section">
        <h2>4.3 Eligibility &amp; Account Responsibilities</h2>
        <p>
          You must be at least 18 years old or have parental/guardian consent to
          place an order. You are responsible for maintaining the
          confidentiality of your account credentials and ensuring your contact
          and delivery details are accurate.
        </p>
      </section>

      <section className="policy-section">
        <h2>4.4 Products, Pricing &amp; Availability</h2>
        <p>
          All prices are listed in Nigerian Naira (₦). We reserve the right to
          update prices, product descriptions, and stock availability at any
          time without prior notice. Colours may appear slightly different
          depending on your screen settings.
        </p>
      </section>

      <section className="policy-section">
        <h2>4.5 Orders &amp; Payment</h2>
        <p>
          Placing an order constitutes an offer to purchase. Orders are
          confirmed only after successful payment through our secure payment
          gateway. We reserve the right to cancel or refuse an order in the
          event of suspected fraud, pricing errors, or stock unavailability.
        </p>
      </section>

      <section className="policy-section">
        <h2>4.6 Delivery &amp; Shop Collection</h2>
        <p>
          Deliveries and shop collections are governed by our Shipping &amp;
          Delivery Policy. Risk of loss passes to the customer upon delivery or
          collection.
        </p>
      </section>

      <section className="policy-section">
        <h2>4.7 Returns, Exchanges &amp; Consumer Rights</h2>
        <p>
          Returns and exchanges are governed by our Returns &amp; Exchanges
          Policy. Nothing in these Terms limits any mandatory consumer rights
          under applicable Nigerian law.
        </p>
      </section>

      <section className="policy-section">
        <h2>4.8 Intellectual Property &amp; Governing Law</h2>
        <p>
          All content, branding, logos, photography, and text on this website
          belong to Joy Africana Luxury and may not be reproduced without
          permission. These Terms &amp; Conditions are governed by the laws of
          the Federal Republic of Nigeria.
        </p>
      </section>

      <section className="policy-section">
        <h2>4.9 Contact Information</h2>
        <p>
          For any questions regarding these Terms &amp; Conditions, please
          contact us via <strong>@joyafricanaluxury</strong> or WhatsApp{' '}
          <strong>+234 811 903 8735</strong>.
        </p>
      </section>
    </PolicyLayout>
  );
}

export default TermsConditions;
