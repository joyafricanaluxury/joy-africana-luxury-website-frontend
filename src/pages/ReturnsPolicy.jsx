import PolicyLayout from '../components/PolicyLayout';

function ReturnsPolicy() {
  return (
    <PolicyLayout title="Returns & Exchanges Policy">
      <section className="policy-section">
        <h2>2.1 Introduction</h2>
        <p>
          At Joy Africana Luxury, we want customers to be satisfied with their
          purchases. This policy explains the circumstances in which customers
          may request a return or exchange. Nothing in this policy is intended
          to remove or restrict any consumer rights that cannot legally be
          excluded.
        </p>
      </section>

      <section className="policy-section">
        <h2>2.2 Eligible Returns for Customers in Nigeria</h2>
        <p>
          Customers within Nigeria must submit a return or exchange request
          within 24 hours of receiving their order in the following
          circumstances:
        </p>
        <ul>
          <li>(1) The wrong size was supplied;</li>
          <li>(2) The product is defective;</li>
          <li>(3) The product arrived damaged;</li>
          <li>(4) An incorrect item was supplied.</li>
        </ul>
        <p style={{ marginTop: '10px' }}>
          Customers should contact us within this period and provide their order
          number and relevant photographs or videos where appropriate. The
          24-hour notification period is an administrative request deadline and
          does not override any longer statutory rights or remedies available
          under applicable law.
        </p>
      </section>

      <section className="policy-section">
        <h2>2.3 Condition of Returned Items</h2>
        <p>
          Where appropriate and consistent with statutory consumer rights, items
          requested for return should be: unworn and unused; unwashed; returned
          with original tags and labels; returned with original packaging where
          available. These conditions will not be used to deny a remedy where
          applicable law gives the customer a right to return or obtain a
          remedy.
        </p>
      </section>

      <section className="policy-section">
        <h2>2.4 Exchange Requests</h2>
        <p>
          Where an exchange is appropriate, the requested replacement will
          depend on product availability. If the requested replacement is
          unavailable, we will communicate the available resolution in
          accordance with applicable law.
        </p>
      </section>

      <section className="policy-section">
        <h2>2.5 Refunds</h2>
        <p>
          Refunds will be provided where required by applicable consumer
          protection law or where otherwise agreed by Joy Africana Luxury. The
          refund method and timeframe will be communicated to the customer.
        </p>
      </section>

      <section className="policy-section">
        <h2>2.6 International Orders</h2>
        <p>
          International purchases are not ordinarily eligible for returns or
          exchanges due to a change of mind, preference or ordering the wrong
          size. However, this restriction does not remove any mandatory consumer
          rights that apply in the customer’s country. Where an international
          order arrives defective, damaged or incorrect, customers should contact
          us with their order number and supporting evidence so that the matter
          can be reviewed.
        </p>
      </section>

      <section className="policy-section">
        <h2>2.7 Return Shipping Costs</h2>
        <p>
          Where an item is defective, damaged or incorrectly supplied,
          responsibility for return shipping costs will be determined in
          accordance with applicable law. For other exchange requests, any
          applicable return or delivery charges will be communicated to the
          customer before the exchange is arranged.
        </p>
      </section>

      <section className="policy-section">
        <h2>2.8 How to Request a Return or Exchange</h2>
        <p>
          Contact us through <strong>@joyafricanaluxury</strong> or WhatsApp{' '}
          <strong>+234 811 903 8735</strong> and provide: your full name,
          order number, description of the issue, and photographs or videos
          where relevant. Our team will review the request and communicate the
          next steps.
        </p>
      </section>
    </PolicyLayout>
  );
}

export default ReturnsPolicy;
